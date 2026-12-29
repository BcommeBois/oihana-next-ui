/**
 * Places the names of all the markers of a map together.
 *
 * Two routes on one map do not know each other, and their names must not
 * overlap either : there is one arranger for each map, whatever draws its
 * markers.
 *
 * It reads the page rather than the data, since the size of a name is only known
 * once it is drawn. Dragging the map moves everything together and changes
 * nothing ; it works when the map zooms, turns or stops, and when a marker comes
 * or goes.
 *
 * @module components/maps/labelArranger
 */

import placeLabels from '../../helpers/geo/placeLabels' ;

/** What the engine calls the element of a marker. */
const MARKER = '.maplibregl-marker' ;

/** The pixels between a marker and its name : the `mx-1.5` of `getMapMarkerLabelClassNames`. */
const GAP = 6 ;

const EVENTS = [ 'zoom' , 'rotate' , 'pitch' , 'moveend' ] ;

/** @type {WeakMap<Object, Object>} */
const arrangers = new WeakMap() ;

/**
 * Reads every marker and every name, then writes the side of each name.
 *
 * @param {Element} container - The element that holds the markers.
 * @param {Map<Element, number>} names - The names, with their order.
 */
export const arrange = ( container , names ) =>
{
    const pins = new Map() ;

    for ( const marker of container.querySelectorAll( MARKER ) )
    {
        pins.set( marker , marker.getBoundingClientRect() ) ;
    }

    const labels = [ ...names ]
        .map( ( [ node , order ] ) => ( { height : node.offsetHeight , node , order , pin : pins.get( node.closest( MARKER ) ) , width : node.offsetWidth } ) )
        .filter( ( { pin } ) => pin )
        .sort( ( a , b ) => a.order - b.order ) ;

    const sides = placeLabels( { frame : container.getBoundingClientRect() , gap : GAP , labels , pins : [ ...pins.values() ] } ) ;

    labels.forEach( ( { node } , index ) => { node.dataset.side = sides[ index ] ?? 'none' ; } ) ;
} ;

const createArranger = map =>
{
    const container = map.getCanvasContainer() ;

    const names = new Map() ;

    let frame = null ;

    // One at a time, and never put off : a zoom asks at every frame, before the last one was served.
    const schedule = () =>
    {
        frame ??= requestAnimationFrame( () =>
        {
            frame = null ;
            arrange( container , names ) ;
        } ) ;
    } ;

    const observer = new MutationObserver( schedule ) ;

    observer.observe( container , { childList : true } ) ;

    for ( const event of EVENTS )
    {
        map.on( event , schedule ) ;
    }

    const stop = () =>
    {
        cancelAnimationFrame( frame ) ;
        observer.disconnect() ;

        for ( const event of EVENTS )
        {
            map.off( event , schedule ) ;
        }

        arrangers.delete( map ) ;
    } ;

    return { names , schedule , stop } ;
} ;

/**
 * Has a name placed with the others, until it is released.
 *
 * @param {Object} map - The map instance.
 * @param {HTMLElement} node - The element of the name, inside its marker.
 * @param {number} order - The lowest is served first.
 * @returns {Function} Releases the name.
 */
const holdLabel = ( map , node , order ) =>
{
    if ( !arrangers.has( map ) )
    {
        arrangers.set( map , createArranger( map ) ) ;
    }

    const { names , schedule , stop } = arrangers.get( map ) ;

    names.set( node , order ) ;
    schedule() ;

    return () =>
    {
        names.delete( node ) ;

        if ( names.size === 0 )
        {
            stop() ;
        }
        else
        {
            schedule() ;
        }
    } ;
} ;

export default holdLabel ;
