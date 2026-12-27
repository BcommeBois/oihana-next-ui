/**
 * Keeps on the map what a tool drew itself, when the map changes style.
 *
 * A style brings its own layers and takes away every other. `Source` and `Layer`
 * put theirs back by themselves ; a tool that talks to the engine does not.
 *
 * @module components/maps/keepLayers
 */

/** The engine says it at once when a style takes the place of another, before anything is drawn. */
const STYLE_LOAD = 'style.load' ;

/** A source starts empty : its tool fills it again. */
const NO_FEATURE = Object.freeze( { features : [] , type : 'FeatureCollection' } ) ;

/**
 * @param {Object} map - The map instance, with the layers to keep already there.
 * @param {Object} options
 * @param {string} options.prefix - How the ids of the GeoJSON sources start.
 * @param {() => void} options.redraw - Called once the layers are back, empty.
 * @returns {() => void} Stops keeping them.
 */
const keepLayers = ( map , { prefix , redraw } ) =>
{
    const style = map.getStyle() ;

    const sources = Object.entries( style?.sources ?? {} ).filter( ( [ id ] ) => id.startsWith( prefix ) ) ;
    const names   = new Set( sources.map( ( [ id ] ) => id ) ) ;
    const layers  = ( style?.layers ?? [] ).filter( ( { source } ) => names.has( source ) ) ;

    const restore = () =>
    {
        const gone = sources.filter( ( [ id ] ) => !map.getSource( id ) ) ;

        if ( gone.length === 0 )
        {
            return ;
        }

        for ( const [ id , source ] of gone )
        {
            map.addSource( id , { ...source , data : NO_FEATURE } ) ;
        }

        for ( const layer of layers )
        {
            if ( !map.getLayer( layer.id ) )
            {
                map.addLayer( layer ) ;
            }
        }

        redraw() ;
    } ;

    map.on( STYLE_LOAD , restore ) ;

    return () => map.off( STYLE_LOAD , restore ) ;
} ;

export default keepLayers ;
