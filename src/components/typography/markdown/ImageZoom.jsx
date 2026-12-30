'use client' ;

import { useCallback , useMemo , useRef , useState } from 'react' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import ImageViewerModal from '../../images/ImageViewerModal' ;

import MarkdownContext from './context' ;

const ZOOMED = 'button[data-zoom]' ;

const itemOf = ( button , index , name ) =>
{
    const { alt , title } = button.dataset ;

    const caption = button.closest( 'figure' )?.querySelector( 'figcaption' )?.textContent ;

    return { alt , caption , id : index , src : button.dataset.zoom , title : caption || title || alt || name } ;
} ;

/**
 * Around a Markdown text whose images open in a viewer, one after the other.
 *
 * @module components/typography/markdown/ImageZoom
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} props.path - i18n path of the texts of `Markdown`.
 */
const ImageZoom = ( { children , path } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const text = useRef( null ) ;

    const [ album , setAlbum ] = useState( null ) ;

    const name = labels.image ?? 'Image' ;

    const openImage = useCallback( button =>
    {
        const buttons = Array.from( text.current?.querySelectorAll( ZOOMED ) ?? [] ) ;

        setAlbum( { index : Math.max( 0 , buttons.indexOf( button ) ) , items : buttons.map( ( item , index ) => itemOf( item , index , name ) ) } ) ;
    }
    , [ name ] ) ;

    // Drawn once an image is asked for, and opened as soon as it is there.
    const open = useCallback( dialog => { dialog?.showModal() ; } , [] ) ;

    const context = useMemo( () => ( { openImage , path } ) , [ openImage , path ] ) ;

    return (
        <MarkdownContext value={ context }>
            <div className="contents" ref={ text }>
                { children }
            </div>
            { album && (
                <ImageViewerModal
                    defaultIndex = { album.index }
                    items        = { album.items }
                    navigation   = { album.items.length > 1 }
                    onClose      = { () => setAlbum( null ) }
                    ref          = { open }
                />
            ) }
        </MarkdownContext>
    ) ;
} ;

ImageZoom.displayName = 'ImageZoom' ;

export default ImageZoom ;
