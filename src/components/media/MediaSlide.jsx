'use client' ;

import { OWN_POINTER_ATTRIBUTE } from '../images/ImageViewer' ;

import { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;

import EmptyState  from '../EmptyState' ;
import PdfViewer   from '../documents/PdfViewer' ;
import TextViewer  from '../documents/TextViewer' ;
import AudioPlayer from '../players/AudioPlayer' ;
import VideoPlayer from '../players/VideoPlayer' ;

import fileTypeIcon from './fileTypeIcon' ;

const OWN_POINTER = Object.freeze( { [ OWN_POINTER_ATTRIBUTE ] : '' } ) ;

/**
 * What a {@link module:components/media/MediaViewer} shows of a file that is not
 * an image : its player, its reader, or its name when nothing here can show it.
 *
 * @module components/media/MediaSlide
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.actions] - The host's buttons, offered again with a file that has no viewer. With them, a PDF and a text leave their own download button out.
 * @param {Object} [props.audioProps]
 * @param {import('./MediaViewer').MediaViewerItem} props.item
 * @param {string} props.kind - One of `MEDIA_KINDS`, except `image`.
 * @param {Object} props.labels - The texts of the viewer.
 * @param {Object} [props.pdfProps]
 * @param {React.Ref} [props.playerRef] - The handle of the video or of the sound.
 * @param {React.Ref} [props.pdfRef] - The handle of the PDF reader.
 * @param {Object} [props.textProps]
 * @param {React.Ref} [props.textRef] - The handle of the text reader.
 * @param {Object} [props.videoProps]
 * @returns {React.JSX.Element}
 */
const MediaSlide = ( { actions , audioProps , item , kind , labels , pdfProps , pdfRef , playerRef , textProps , textRef , videoProps } ) =>
{
    const { description , duration , fileName , peaks , poster , resumeKey , source , src , startTime , title , tracks , type } = item ;

    switch ( kind )
    {
        case MEDIA_KINDS.VIDEO :
        {
            return (
                <VideoPlayer
                    poster    = { poster }
                    resumeKey = { resumeKey }
                    src       = { src }
                    startTime = { startTime }
                    title     = { title }
                    tracks    = { tracks }
                    { ...videoProps }
                    aspectRatio = "auto"
                    className   = "size-full focus-visible:outline-transparent"
                    ref         = { playerRef }
                />
            ) ;
        }

        case MEDIA_KINDS.AUDIO :
        {
            return (
                // The buttons of the album are on both sides.
                <div className="flex w-full justify-center px-16">
                    <AudioPlayer
                        artwork     = { poster }
                        className   = "max-w-xl"
                        description = { description }
                        duration    = { duration }
                        peaks       = { peaks }
                        resumeKey   = { resumeKey }
                        src         = { src }
                        startTime   = { startTime }
                        title       = { title }
                        { ...audioProps }
                        ref         = { playerRef }
                    />
                </div>
            ) ;
        }

        case MEDIA_KINDS.PDF :
        {
            return (
                <div className="flex size-full select-text" { ...OWN_POINTER }>
                    <PdfViewer
                        fileName = { fileName ?? title }
                        source   = { source ?? src }
                        { ...pdfProps }
                        className    = "min-w-0 flex-1 focus-visible:outline-transparent"
                        ref          = { pdfRef }
                        // The full screen is the one of the viewer around, and so is the download when the host has its buttons there.
                        toolbarProps = { { showDownload : !actions , showFullscreen : false , ...pdfProps?.toolbarProps } }
                    />
                </div>
            ) ;
        }

        case MEDIA_KINDS.TEXT :
        {
            return (
                <div className="flex size-full select-text" { ...OWN_POINTER }>
                    <TextViewer
                        fileName     = { fileName ?? title }
                        showDownload = { !actions }
                        source       = { source ?? src }
                        type         = { type }
                        { ...textProps }
                        className    = "min-w-0 flex-1"
                        ref          = { textRef }
                    />
                </div>
            ) ;
        }

        default :
        {
            const Icon = fileTypeIcon( type ) ;

            return (
                <div className="px-16">
                    <EmptyState
                        actions     = { actions }
                        description = { labels.noPreview ?? 'This type of file cannot be shown here.' }
                        icon        = { <Icon /> }
                        title       = { title ?? fileName ?? labels.file ?? 'File' }
                    />
                </div>
            ) ;
        }
    }
} ;

MediaSlide.displayName = 'MediaSlide' ;

export default MediaSlide ;
