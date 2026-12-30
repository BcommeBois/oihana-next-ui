/**
 * Rehype plugin : what is done of the images of a text. An image alone in its paragraph, or written
 * alone in HTML, becomes a `figure`, with its title under it (`captions`), and an image that is not in a link may be opened
 * (`zoom`).
 *
 * @module components/typography/markdown/readImages
 *
 * @param {Object} options
 * @param {boolean} [options.captions=false]
 * @param {( url : string , key : string , node : Object ) => ?string} [options.urlTransform] - The one of the text : an address it takes away leaves no image.
 * @param {boolean} [options.zoom=false]
 */

import { defaultUrlTransform } from 'react-markdown' ;

/** What an image that is a button cannot be in. */
const HOLDERS = new Set( [ 'a' , 'picture' , 'summary' ] ) ;

const isSpace = node => ( node.type === 'text' && !node.value.trim() ) || node.type === 'comment' ;

const imageOf = node => node?.tagName === 'img' ? node : node?.tagName === 'a' && node.children.length === 1 ? imageOf( node.children[ 0 ] ) : null ;

/** Whether nothing is written beside a child of the text. */
const isAlone = ( nodes , index ) => [ nodes[ index - 1 ] , nodes[ index + 1 ] ].every( node => !node || ( isSpace( node ) && node.value?.includes( '\n' ) ) ) ;

const caption = ( node , urlTransform ) =>
{
    if ( node.type === 'root' )
    {
        node.children = node.children.map( ( child , index ) => imageOf( child ) && isAlone( node.children , index ) ? caption( { children : [ child ] , properties : {} , tagName : 'p' , type : 'element' } , urlTransform ) ?? child : child ) ;
    }

    if ( node.tagName !== 'p' )
    {
        return null ;
    }

    const [ only , ...others ] = node.children.filter( child => !isSpace( child ) ) ;

    const image = others.length === 0 ? imageOf( only ) : null ;
    const title = image?.properties.src && urlTransform( String( image.properties.src ) , 'src' , image ) && image.properties.title ;

    if ( title )
    {
        const { title : _ , ...properties } = image.properties ;

        // Said once : under the image.
        image.properties = properties ;
        node.tagName     = 'figure' ;
        node.children    = [ only , { children : [ { type : 'text' , value : title } ] , properties : {} , tagName : 'figcaption' , type : 'element' } ] ;

        return node ;
    }

    return null ;
} ;

const readImages = ( { captions = false , urlTransform = defaultUrlTransform , zoom = false } = {} ) => tree =>
{
    const read = ( node , linked ) =>
    {
        if ( captions )
        {
            caption( node , urlTransform ) ;
        }

        if ( zoom && !linked && node.tagName === 'img' )
        {
            node.properties = { ...node.properties , dataZoom : 'true' } ;
        }

        const held = linked || HOLDERS.has( node.tagName ) ;

        for ( const child of node.children ?? [] )
        {
            read( child , held ) ;
        }
    } ;

    read( tree , false ) ;
} ;

export default readImages ;
