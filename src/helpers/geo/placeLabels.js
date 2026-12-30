/**
 * Where the name of each marker goes, so that two of them never overlap.
 *
 * A name goes to the right of its marker, or to the left when something is
 * already there. With no room on either side it is not shown : a name written
 * over another one makes two that cannot be read. The first names given are the
 * first served.
 *
 * What is « already there » is every marker, and the names placed before. The
 * edge of the frame counts less : a name goes to the side that keeps it whole,
 * and is cut by the frame when neither does.
 *
 * @module helpers/geo/placeLabels
 *
 * @typedef {{ bottom : number , left : number , right : number , top : number }} Box In pixels, as `getBoundingClientRect` gives it.
 *
 * @param {Object} options
 * @param {Box} [options.frame] - What is seen of the map.
 * @param {number} [options.gap=0] - The pixels between a marker and its name.
 * @param {Array<{ height : number , pin : Box , width : number }>} options.labels - The names, the most important first. `pin` is one of `pins`.
 * @param {Box[]} options.pins - Every marker of the map, with a name or not.
 * @returns {Array<'left'|'right'|null>} A side for each name, `null` when it is not shown.
 *
 * @example
 * ```js
 * const pin = { bottom : 20 , left : 0 , right : 20 , top : 0 } ;
 *
 * placeLabels( { labels : [ { height : 16 , pin , width : 60 } ] , pins : [ pin ] } ) ;
 * // → [ 'right' ]
 * ```
 */
const SIDES = [ 'right' , 'left' ] ;

const overlaps = ( a , b ) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom ;

/** The pixels of a cell : a name is looked for among its neighbours only, and a map may have hundreds of them. */
const CELL = 64 ;

/** More rows than a page can have : what makes the number of a cell its own. */
const ROWS = 2 ** 20 ;

const cellsOf = ( { bottom , left , right , top } ) =>
{
    const cells = [] ;

    for ( let column = Math.floor( left / CELL ) ; column * CELL <= right ; column++ )
    {
        for ( let row = Math.floor( top / CELL ) ; row * CELL <= bottom ; row++ )
        {
            cells.push( column * ROWS + row ) ;
        }
    }

    return cells ;
} ;

/** Farther than any page : a number that large cannot count cells. */
const FAR = 1e9 ;

/** A box over so many pixels is compared with all the others : its cells would take longer. */
const LARGE = 1000 * CELL * CELL ;

const isApart = ( { bottom , left , right , top } ) => !( ( right - left + CELL ) * ( bottom - top + CELL ) < LARGE && Math.abs( left ) < FAR && Math.abs( top ) < FAR ) ;

const createGrid = () =>
{
    const all   = [] ;
    const apart = [] ;
    const grid  = new Map() ;

    return {
        add : box =>
        {
            all.push( box ) ;

            if ( isApart( box ) )
            {
                apart.push( box ) ;
                return ;
            }

            for ( const cell of cellsOf( box ) )
            {
                grid.get( cell )?.push( box ) ?? grid.set( cell , [ box ] ) ;
            }
        } ,
        isTaken : ( box , own ) =>
        {
            const hides = other => other.pin !== own && overlaps( box , other ) ;

            return isApart( box ) ? all.some( hides ) : apart.some( hides ) || cellsOf( box ).some( cell => grid.get( cell )?.some( hides ) ) ;
        } ,
    } ;
} ;

const placeLabels = ( { frame , gap = 0 , labels , pins } ) =>
{
    const grid = createGrid() ;

    // Copied : a value of a `DOMRect` takes long to read.
    for ( const pin of pins )
    {
        const { bottom , left , right , top } = pin ;

        grid.add( { bottom , left , pin , right , top } ) ;
    }

    return labels.map( ( { height , pin , width } ) =>
    {
        const top = ( pin.top + pin.bottom - height ) / 2 ;

        const free = SIDES.flatMap( side =>
        {
            const left = side === 'right' ? pin.right + gap : pin.left - gap - width ;

            const box = { bottom : top + height , left , right : left + width , side , top } ;

            return grid.isTaken( box , pin ) ? [] : [ box ] ;
        } ) ;

        const box = free.find( ( { left , right } ) => !frame || ( left >= frame.left && right <= frame.right ) ) ?? free[ 0 ] ;

        if ( !box )
        {
            return null ;
        }

        grid.add( box ) ;

        return box.side ;
    } ) ;
} ;

export default placeLabels ;
