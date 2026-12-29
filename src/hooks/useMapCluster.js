'use client' ;

/**
 * Groups map points into clusters, following the viewport.
 *
 * ### Why not the engine's own clustering
 *
 * MapLibre can cluster a GeoJSON source on its own, but reading the result back
 * means `querySourceFeatures`, which only returns what is in the tiles already
 * rendered. The answer then depends on the state of the renderer : it needs a
 * layer, even an invisible one, for the tiles to load at all, and it cannot be
 * exercised outside a browser.
 *
 * `clusterPoints` does the same grouping in plain JavaScript : it is
 * deterministic and answers before anything is drawn — which is what lets the
 * markers stay DOM elements styled from the theme rather than a paint spec.
 *
 * ### The map is a parameter, not something this reaches for
 *
 * It would be shorter to read the enclosing map out of its context here. It
 * would also make a hook depend on a component, which nothing else in this
 * folder does, and would tie the grouping to being rendered inside a map. The
 * caller passes the instance ; without one the hook still converts and still
 * groups, it simply has no viewport to narrow by.
 *
 * @module hooks/useMapCluster
 */

import { useCallback , useEffect , useMemo , useState } from 'react' ;

import clusterPoints from '../helpers/geo/clusterPoints' ;
import placeItems    from '../helpers/geo/placeItems' ;

/**
 * @typedef {Object} MapClusterEntry
 * @property {string|number} id - Stable key for React.
 * @property {number} latitude
 * @property {number} longitude
 * @property {boolean} cluster - True when this stands for several points.
 * @property {number} count - How many points it stands for ; 1 for a single one.
 * @property {number} [clusterId] - The id `clusterPoints` gave it, on a cluster only.
 * @property {*} [item] - The source object, on a single point only.
 * @property {Object} [point] - What `fromSchema` returned, on a single point only.
 * @property {number} [rank] - Its place among the items that have a position, on a single point only.
 */

/**
 * Reads a list of places and returns what should be drawn at the current
 * viewport — single points, or clusters standing for several.
 *
 * With `enabled` off it is a straight conversion : every placeable item comes
 * back as its own entry, in order, and the viewport is never consulted.
 *
 * @param {Object} props
 * @param {boolean} [props.enabled=false] - Group points into clusters.
 * @param {Array} props.items - Places, `GeoCoordinates`, or anything `fromSchema` reads.
 * @param {Object|null} [props.map] - The map instance, read for its viewport. Without one, clustering waits.
 * @param {Object} [props.options] - How to group — `radius` (60), `maxZoom` (16), `minPoints` (2).
 * @param {'geo'|'flat'} [props.prefer] - Forwarded to `fromSchema`.
 * @returns {{ entries : MapClusterEntry[] , expand : Function }} What to draw, and `expand( entry )` to open a cluster.
 */
const useMapCluster = ( { enabled = false , items , map , options , prefer } = {} ) =>
{
    const [ viewport , setViewport ] = useState( null ) ;

    // Every item that has a position, paired with the object it came from.
    const points = useMemo( () => placeItems( items , { prefer } ) , [ items , prefer ] ) ;

    // Read one by one : an object written inline in a page is a new one at every render.
    const { maxZoom , minPoints , radius } = options ?? {} ;

    const clusters = useMemo( () => enabled && points.length > 0
        ? clusterPoints( points.map( ( { point } ) => point ) , { maxZoom , minPoints , radius } )
        : null
    , [ enabled , maxZoom , minPoints , points , radius ] ) ;

    // The viewport is read, never driven : the map stays uncontrolled, and this
    // only asks it where it currently is.
    useEffect( () =>
    {
        if ( !map || !enabled )
        {
            return ;
        }

        const read = () =>
        {
            const bounds = map.getBounds() ;

            setViewport({
                bbox : [ bounds.getWest() , bounds.getSouth() , bounds.getEast() , bounds.getNorth() ] ,
                zoom : Math.round( map.getZoom() ) ,
            }) ;
        } ;

        read() ;

        map.on( 'moveend' , read ) ;

        return () => { map.off( 'moveend' , read ) ; } ;
    }
    , [ enabled , map ] ) ;

    const entries = useMemo( () =>
    {
        if ( !enabled )
        {
            return points.map( ( { id , item , point } , rank ) => ({
                cluster   : false ,
                count     : 1 ,
                id ,
                item ,
                latitude  : point.latitude ,
                longitude : point.longitude ,
                point ,
                rank ,
            }) ) ;
        }

        if ( !clusters || !viewport )
        {
            return [] ;
        }

        return clusters.read( viewport.bbox , viewport.zoom ).map( ( { cluster , count , id : clusterId , index , latitude , longitude } ) =>
        {
            if ( cluster )
            {
                return {
                    cluster   : true ,
                    clusterId ,
                    count ,
                    id        : `cluster-${ clusterId }` ,
                    latitude ,
                    longitude ,
                } ;
            }

            const { id , item , point } = points[ index ] ;

            return {
                cluster   : false ,
                count     : 1 ,
                id ,
                item ,
                latitude ,
                longitude ,
                point ,
                rank      : index ,
            } ;
        }) ;
    }
    , [ clusters , enabled , points , viewport ] ) ;

    /**
     * Opens a cluster : eases to the zoom at which it comes apart.
     *
     * @param {MapClusterEntry} entry - The cluster to open.
     */
    const expand = useCallback( ( entry ) =>
    {
        if ( !clusters || !map || !entry?.cluster )
        {
            return ;
        }

        map.easeTo({
            center : [ entry.longitude , entry.latitude ] ,
            zoom   : clusters.expansionZoom( entry.clusterId ) ,
        }) ;
    }
    , [ clusters , map ] ) ;

    return { entries , expand } ;
} ;

export default useMapCluster ;
