/**
 * Groups points that would overlap on a map, zoom by zoom.
 *
 * The grouping is the one map engines use : points are projected to Web
 * Mercator, then merged from the closest zoom outwards, each zoom starting from
 * the groups of the one before. A group sits at the mean position of its points.
 *
 * Two points on either side of the antimeridian are never grouped together, but
 * a frame that crosses it is read whole.
 *
 * It is meant for points drawn as page elements : hundreds of them, a few
 * thousand at most.
 *
 * @module helpers/geo/clusterPoints
 */

/** Width of the world at zoom 0, in pixels, for the engine that draws it. */
const WORLD = 512 ;

/** A group id is `rank * ID_BASE + zoom` : the zoom has to stay under it. */
const ID_BASE  = 32 ;
const MAX_ZOOM = 30 ;

/** Keeps the key of a cell an exact integer, however small the radius. */
const MIN_CELL = 2 ** -24 ;
const ROW      = 2 ** 26 ;

const clamp = ( value , min , max ) => Math.max( min , Math.min( value , max ) ) ;

/** Brings a horizontal distance back into [ 0 , 1 [, one turn of the world. */
const wrap = ( value ) => value - Math.floor( value ) ;

const toX = ( longitude ) => longitude / 360 + 0.5 ;

const toY = ( latitude ) =>
{
    const sine = Math.sin( ( latitude * Math.PI ) / 180 ) ;

    return clamp( 0.5 - ( 0.25 * Math.log( ( 1 + sine ) / ( 1 - sine ) ) ) / Math.PI , 0 , 1 ) ;
} ;

const toLongitude = ( x ) => ( x - 0.5 ) * 360 ;

const toLatitude = ( y ) => ( 360 * Math.atan( Math.exp( ( 0.5 - y ) * 2 * Math.PI ) ) ) / Math.PI - 90 ;

/**
 * Files the nodes in square cells, and returns what finds the ones around a node.
 *
 * A cell is at least as wide as the reach, so the nine cells around a node hold
 * all of its neighbours.
 */
const indexNodes = ( nodes , reach ) =>
{
    const size  = Math.max( reach , MIN_CELL ) ;
    const cells = new Map() ;

    nodes.forEach( ( { x , y } , position ) =>
    {
        const key  = Math.floor( x / size ) * ROW + Math.floor( y / size ) ;
        const cell = cells.get( key ) ;

        if ( cell )
        {
            cell.push( position ) ;
        }
        else
        {
            cells.set( key , [ position ] ) ;
        }
    }) ;

    return ( { x , y } , accept ) =>
    {
        const column = Math.floor( x / size ) ;
        const row    = Math.floor( y / size ) ;
        const found  = [] ;

        for ( let c = column - 1 ; c <= column + 1 ; c++ )
        {
            for ( let r = row - 1 ; r <= row + 1 ; r++ )
            {
                for ( const position of cells.get( c * ROW + r ) ?? [] )
                {
                    const dx = nodes[ position ].x - x ;
                    const dy = nodes[ position ].y - y ;

                    if ( accept( position ) && dx * dx + dy * dy <= reach * reach )
                    {
                        found.push( position ) ;
                    }
                }
            }
        }

        return found ;
    } ;
} ;

/** Merges the nodes of one zoom. Returns the same array when nothing merged. */
const mergeNodes = ( nodes , { minPoints , radius , zoom } ) =>
{
    const around = indexNodes( nodes , radius / ( WORLD * 2 ** zoom ) ) ;
    const taken  = new Uint8Array( nodes.length ) ;
    const free   = ( position ) => !taken[ position ] ;
    const merged = [] ;

    nodes.forEach( ( node , position ) =>
    {
        if ( taken[ position ] )
        {
            return ;
        }

        taken[ position ] = 1 ;

        const neighbours = around( node , free ) ;

        let { count } = node ;
        let x = node.x * count ;
        let y = node.y * count ;

        for ( const neighbour of neighbours )
        {
            const other = nodes[ neighbour ] ;

            taken[ neighbour ] = 1 ;

            count += other.count ;
            x     += other.x * other.count ;
            y     += other.y * other.count ;
        }

        if ( neighbours.length > 0 && count >= minPoints )
        {
            merged.push( { count , id : node.rank * ID_BASE + zoom , rank : node.rank , x : x / count , y : y / count } ) ;
        }
        else
        {
            merged.push( node , ...neighbours.map( ( neighbour ) => nodes[ neighbour ] ) ) ;
        }
    }) ;

    return merged.length === nodes.length ? nodes : merged ;
} ;

/**
 * @typedef {Object} PointCluster
 * @property {boolean} cluster - True when this stands for several points.
 * @property {number} count - How many points it stands for ; 1 for a single one.
 * @property {number} [id] - On a group only. The same points give the same id, whatever the frame.
 * @property {number} [index] - On a single point only : its rank in `points`.
 * @property {number} latitude
 * @property {number} longitude
 */

/**
 * Groups the points once for every zoom, and returns what reads the result.
 *
 * - `read( [ west , south , east , north ] , zoom )` gives the `PointCluster[]`
 *   of a frame. The count of a group includes its points out of the frame.
 * - `expansionZoom( id )` gives the zoom at which a group comes apart.
 *
 * @param {Array<{ latitude : number , longitude : number }>} [points]
 * @param {Object} [options]
 * @param {number} [options.maxZoom=16] - Closest zoom at which points are still grouped, 30 at most.
 * @param {number} [options.minPoints=2] - Fewest points that make a group.
 * @param {number} [options.radius=60] - How close two points have to be to group, in pixels.
 * @returns {{ expansionZoom : function(number) : number , read : function(number[], number) : PointCluster[] }}
 *
 * @example
 * ```js
 * const clusters = clusterPoints( [ { latitude : 48.85 , longitude : 2.35 } , { latitude : 48.86 , longitude : 2.35 } ] ) ;
 *
 * clusters.read( [ -180 , -90 , 180 , 90 ] , 3 ) ;
 * // → [ { cluster : true , count : 2 , id : 11 , latitude : 48.855… , longitude : 2.35 } ]
 * ```
 */
const clusterPoints = ( points = [] , { maxZoom = 16 , minPoints = 2 , radius = 60 } = {} ) =>
{
    const closest = clamp( Math.floor( maxZoom ) , 0 , MAX_ZOOM ) ;
    const levels  = [] ;

    // Past the closest zoom, every point stands alone.
    levels[ closest + 1 ] = points.map( ( { latitude , longitude } , rank ) => ({ count : 1 , rank , x : toX( longitude ) , y : toY( latitude ) }) ) ;

    for ( let zoom = closest ; zoom >= 0 ; zoom-- )
    {
        levels[ zoom ] = mergeNodes( levels[ zoom + 1 ] , { minPoints , radius , zoom } ) ;
    }

    const describe = ( { count , id , rank , x , y } ) => id === undefined
        ? { cluster : false , count , index : rank , latitude : points[ rank ].latitude , longitude : points[ rank ].longitude }
        : { cluster : true  , count , id , latitude : toLatitude( y ) , longitude : toLongitude( x ) } ;

    return {
        expansionZoom : ( id ) => ( id % ID_BASE ) + 1 ,

        read : ( [ west , south , east , north ] , zoom ) =>
        {
            const left   = toX( west ) ;
            const top    = toY( north ) ;
            const bottom = toY( south ) ;
            const span   = toX( east ) - left ;
            const width  = span >= 1 ? 1 : wrap( span ) ;

            return levels[ clamp( Math.floor( zoom ) , 0 , closest + 1 ) ]
                .filter( ( { x , y } ) => y >= top && y <= bottom && wrap( x - left ) <= width )
                .map( describe ) ;
        } ,
    } ;
} ;

export default clusterPoints ;
