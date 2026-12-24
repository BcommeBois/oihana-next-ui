'use client' ;

import { MdOpenInNew } from 'react-icons/md' ;

import { OWN_POINTER_ATTRIBUTE } from '../images/ImageViewer' ;

import { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;

import parseWebAddress from '../../helpers/net/parseWebAddress' ;
import readEmbed       from '../../helpers/players/readEmbed' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

import EmptyState  from '../EmptyState' ;
import PdfViewer   from '../documents/PdfViewer' ;
import TextViewer  from '../documents/TextViewer' ;
import AudioPlayer from '../players/AudioPlayer' ;
import MediaEmbed  from '../players/MediaEmbed' ;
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
 * @param {Object} [props.embedProps]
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
const MediaSlide = ( { actions , audioProps , embedProps , item , kind , labels , pdfProps , pdfRef , playerRef , textProps , textRef , videoProps } ) =>
{
    const { description , duration , fileName , peaks , poster , resumeKey , source , src , startTime , title , tracks , type , url } = item ;

    switch ( kind )
    {
        case MEDIA_KINDS.VIDEO :
        {
            return (
                <VideoPlayer
                    duration  = { duration }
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

        case MEDIA_KINDS.EMBED :
        {
            const embed = readEmbed( url , { services : embedProps?.services } ) ;

            // A player with a height of its own is in the middle ; the others take the whole slide.
            const sized = !embed || Boolean( embed.height ) ;

            return (
                <div className={ cn( 'flex size-full justify-center p-3' , sized && 'items-center' ) } { ...OWN_POINTER }>
                    <MediaEmbed
                        poster = { poster }
                        title  = { title }
                        url    = { url }
                        { ...embedProps }
                        aspectRatio = "auto"
                        className   = { sized ? 'max-w-2xl' : 'h-full' }
                    />
                </div>
            ) ;
        }

        default :
        {
            const Icon = fileTypeIcon( type ) ;

            const page = parseWebAddress( url )?.href ;

            return (
                <div className="px-16">
                    <EmptyState
                        actions     =
                        {
                            page ? (
                                <>
                                    { actions }
                                    <Button as="a" href={ page } icon={ MdOpenInNew } rel="noopener noreferrer" size="sm" style="soft" target="_blank">
                                        { labels.openPage ?? 'Open its page in a new tab' }
                                    </Button>
                                </>
                            ) : actions
                        }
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
