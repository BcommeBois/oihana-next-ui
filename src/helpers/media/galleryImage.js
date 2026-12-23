/**
 * What a gallery shows of a file : the image itself, the poster of a video or
 * the cover of a sound, with its copies in several sizes.
 *
 * The small image always comes from the copies ; the large one only when the
 * address of the file is one of them. Otherwise the file was asked for as such —
 * the original of a photo — and a copy would not be it.
 *
 * @module helpers/media/galleryImage
 *
 * @param {import('../../components/media/MediaViewer').MediaViewerItem} item
 * @returns {?{ large : { src : string , srcSet : (string|undefined) } , small : { src : string , srcSet : (string|undefined) } }} `null` without an image.
 *
 * @example
 * ```js
 * galleryImage( { copies : [ { src : '/a-1600.jpg' , width : 1600 } , { src : '/a-200.jpg' , width : 200 } ] , src : '/a-1600.jpg' , type : 'image/jpeg' } ) ;
 * // { large : { src : '/a-1600.jpg' , srcSet : '/a-1600.jpg 1600w, /a-200.jpg 200w' } , small : { … } }
 * ```
 */

import mediaKind , { MEDIA_KINDS } from '../files/mediaKind' ;

/**
 * The `srcset` of the copies whose width is known, `undefined` for fewer than two :
 * there would be nothing to choose from. A space would end the address.
 *
 * @param {Array<{ src : string , width : number }>} copies
 * @returns {string|undefined}
 */
const srcSetOf = copies =>
{
    const known = copies.filter( ( { src , width } ) => src && width > 0 ) ;

    return known.length > 1 ? known.map( ( { src , width } ) => `${ src.replace( /\s/g , '%20' ) } ${ Math.round( width ) }w` ).join( ', ' ) : undefined ;
} ;

const galleryImage = item =>
{
    const { copies = [] , poster , src : address , srcSet : given } = item ?? {} ;

    const image = mediaKind( item ) === MEDIA_KINDS.IMAGE ;

    const src = image ? address : poster ;

    if ( typeof src !== 'string' || src === '' )
    {
        return null ;
    }

    const srcSet = ( image ? given : undefined ) ?? srcSetOf( copies ) ;

    const smallest = copies.findLast( copy => copy.src )?.src ;

    return {
        large : { src , srcSet : ( image && given ) || copies.some( copy => copy.src === src ) ? srcSet : undefined } ,
        small : { src : srcSet ? src : smallest ?? src , srcSet } ,
    } ;
} ;

export default galleryImage ;
