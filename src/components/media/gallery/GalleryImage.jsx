'use client' ;

import { useCallback , useState } from 'react' ;

import { MdImage , MdOndemandVideo } from 'react-icons/md' ;

import mediaKind , { MEDIA_KINDS } from '../../../helpers/files/mediaKind' ;
import galleryImage                from '../../../helpers/media/galleryImage' ;

import cn from '../../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../../themes/typography/textOverflow' ;

import fileTypeIcon from '../fileTypeIcon' ;

/**
 * The type `fileTypeIcon` knows, for the files that only have a `kind`.
 */
const TYPES = Object.freeze( { [ MEDIA_KINDS.AUDIO ] : 'audio/' , [ MEDIA_KINDS.PDF ] : 'application/pdf' , [ MEDIA_KINDS.VIDEO ] : 'video/' } ) ;

/**
 * The icon of a file without an image, or whose image could not be read.
 *
 * @param {string} kind
 * @param {string} [type]
 * @returns {React.ElementType}
 */
const iconOf = ( kind , type ) =>
{
    if ( kind === MEDIA_KINDS.IMAGE )
    {
        return MdImage ;
    }

    return kind === MEDIA_KINDS.EMBED ? MdOndemandVideo : fileTypeIcon( TYPES[ kind ] ?? type ) ;
} ;

/**
 * The image of a file in a gallery, large or small, or its icon. It is mute :
 * the button or the slide around it has the name.
 *
 * @module components/media/gallery/GalleryImage
 *
 * @param {Object} props
 * @param {string} [props.className] - Classes on the image.
 * @param {boolean} [props.eager=false] - Read at once, else when it comes near.
 * @param {import('../MediaViewer').MediaViewerItem} props.item
 * @param {Function} [props.onReady] - Once the image is read, or cannot be.
 * @param {boolean} [props.priority=false] - Before the other images of the page.
 * @param {string} props.sizes - The `sizes` of the `<img>`.
 * @param {boolean} [props.small=false] - A thumbnail : its smallest copies, and no name under the icon.
 * @returns {React.JSX.Element}
 */
const GalleryImage = ( { className , eager = false , item , onReady , priority = false , sizes , small = false } ) =>
{
    const [ failed , setFailed ] = useState( null ) ;

    const images = galleryImage( item ) ;
    const image  = small ? images?.small : images?.large ;
    const src    = image?.src ;

    // An image read, or refused, before React was there to listen says so on its node.
    const settled = useCallback( node =>
    {
        if ( node?.complete && node.currentSrc )
        {
            if ( node.naturalWidth === 0 )
            {
                setFailed( src ) ;
            }

            onReady?.() ;
        }
    }
    , [ onReady , src ] ) ;

    if ( !image || failed === src )
    {
        const Icon = iconOf( mediaKind( item ) , item.type ) ;

        return (
            <span className="flex size-full min-w-0 flex-col items-center justify-center gap-2 p-1 text-muted">
                <Icon aria-hidden="true" className={ small ? 'size-6' : 'size-16' } />
                { !small && item.title && <span className={ cn( 'max-w-full px-4 text-center text-sm' , TRUNCATE_NAME ) }>{ item.title }</span> }
            </span>
        ) ;
    }

    return (
        // biome-ignore lint/performance/noImgElement: the host's own address and copies — not for next/image to rewrite.
        <img
            loading       = { eager || priority ? 'eager' : 'lazy' }
            alt           = ""
            className     = { cn( 'size-full' , className ) }
            decoding      = "async"
            draggable     = { false }
            fetchPriority = { priority ? 'high' : undefined }
            onError       = { () => { setFailed( src ) ; onReady?.() ; } }
            onLoad        = { onReady }
            ref           = { settled }
            sizes         = { image.srcSet ? sizes : undefined }
            srcSet        = { image.srcSet }
            src           = { src }
        />
    ) ;
} ;

GalleryImage.displayName = 'GalleryImage' ;

export default GalleryImage ;
