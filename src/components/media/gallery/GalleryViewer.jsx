'use client' ;

import { useEffect , useState } from 'react' ;

import useModal from '../../modals/hooks/useModal' ;

import MediaViewerModal , { MEDIA_VIEWER_PRESENTATIONS } from '../MediaViewerModal' ;

/**
 * The viewer a gallery opens, in a module of its own : `MediaGallery` only asks
 * for it when it is about to open, with the players and the readers it brings.
 *
 * A video starts when it is the one that was pressed, not when the reader comes
 * to it from another file.
 *
 * @module components/media/gallery/GalleryViewer
 *
 * @param {Object} props - Those of `MediaViewerModal`, and :
 * @param {Object} [props.audioProps]
 * @param {number} props.index
 * @param {Function} props.onClose
 * @param {Function} props.onIndexChange
 * @param {boolean} props.open
 * @param {Object} [props.videoProps]
 * @returns {React.JSX.Element}
 */
const GalleryViewer = ( { audioProps , onClose , onIndexChange , open : wanted , videoProps , ...rest } ) =>
{
    const { modalRef , open } = useModal() ;

    const [ pressed , setPressed ] = useState( true ) ;

    useEffect( () =>
    {
        if ( wanted )
        {
            open() ;
        }
    }
    , [ open , wanted ] ) ;

    return (
        <MediaViewerModal
            presentation = { MEDIA_VIEWER_PRESENTATIONS.FULLSCREEN }
            { ...rest }
            audioProps = { { autoPlay : pressed , ...audioProps } }
            onClose    = { event =>
            {
                setPressed( true ) ;
                onClose( event ) ;
            } }
            onIndexChange = { ( rank , item ) =>
            {
                setPressed( false ) ;
                onIndexChange( rank , item ) ;
            } }
            ref        = { modalRef }
            videoProps = { { autoPlay : pressed , ...videoProps } }
        />
    ) ;
} ;

GalleryViewer.displayName = 'GalleryViewer' ;

export default GalleryViewer ;
