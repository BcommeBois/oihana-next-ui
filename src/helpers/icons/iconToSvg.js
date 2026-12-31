/**
 * The file of an icon of `react-icons` : the text of its `<svg>`, and the address
 * that holds it. Nothing is rendered : the drawing is read in what the component
 * returns.
 *
 * @module helpers/icons/iconToSvg
 */

const XMLNS = 'http://www.w3.org/2000/svg' ;

/** What `react-icons` gives to every icon that does not say otherwise. */
const DEFAULTS = { stroke : 'currentColor' , fill : 'currentColor' , strokeWidth : '0' } ;

/** The attributes of SVG written with a hyphen. The others keep their capitals (`viewBox`). */
const HYPHENED = /^(?:clip(?:Path|Rule)$|color(?:Interpolation|Rendering)|dominantBaseline|enableBackground|fill|flood|font|lighting|marker|paint|shape|stop|stroke|text(?:Anchor|Decoration|Rendering)|vectorEffect|writingMode)/ ;

/** Of no use in a file. */
const IGNORED = new Set( [ 'aria-hidden' , 'children' , 'className' , 'key' , 'ref' , 'role' , 'style' , 'xmlns' ] ) ;

const ENTITIES = { '"' : '&quot;' , '&' : '&amp;' , '<' : '&lt;' , '>' : '&gt;' } ;

const escapeText = value => String( value ).replace( /["&<>]/g , character => ENTITIES[ character ] ) ;

const writeAttributes = attributes => Object.entries( attributes )
    .filter( ( [ name , value ] ) => !IGNORED.has( name ) && !name.startsWith( 'on' ) && ( typeof value === 'string' || typeof value === 'number' ) )
    .map( ( [ name , value ] ) => ` ${ HYPHENED.test( name ) ? name.replace( /[A-Z]/g , letter => `-${ letter.toLowerCase() }` ) : name }="${ escapeText( value ) }"` )
    .join( '' ) ;

const writeNodes = node =>
{
    if ( Array.isArray( node ) )
    {
        return node.map( writeNodes ).join( '' ) ;
    }

    if ( typeof node === 'string' || typeof node === 'number' )
    {
        return escapeText( node ) ;
    }

    if ( typeof node?.type !== 'string' )
    {
        return '' ;
    }

    const content = writeNodes( node.props.children ) ;

    return `<${ node.type }${ writeAttributes( node.props ) }${ content ? `>${ content }</${ node.type }>` : '/>' }` ;
} ;

/**
 * @param {Function} Icon - A component of `react-icons`.
 * @returns {string} The `<svg>`, drawn in `currentColor`.
 *
 * @example
 * ```js
 * iconToSvg( LuHouse ) ; // '<svg xmlns="http://www.w3.org/2000/svg" stroke="currentColor" …>…</svg>'
 * ```
 */
const iconToSvg = Icon =>
{
    const { attr , children } = Icon( {} ).props ;

    return `<svg xmlns="${ XMLNS }"${ writeAttributes( { ...DEFAULTS , ...attr } ) }>${ writeNodes( children ) }</svg>` ;
} ;

/**
 * @param {string} svg
 * @returns {string} An address that holds the drawing, for the `src` of an image, of `IconDrawing` or of `IconTile`.
 */
export const getSvgAddress = svg => `data:image/svg+xml,${ encodeURIComponent( svg ) }` ;

export default iconToSvg ;
