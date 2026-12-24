'use client' ;

/**
 * VideoFramePicker — chooses the image that stands for a video, and gives it as a JPEG file.
 * The video is not touched, and nothing is sent.
 *
 * A few images are proposed, spread over the video ; the slider goes to any other instant,
 * and the large image follows it. What is seen is what is given.
 *
 * ### Nothing is chosen at first
 *
 * `onChange` only speaks for a choice of the reader : a proposed image pressed, or the
 * slider let go. An instant given in `defaultValue` is shown as chosen, and tells nothing.
 *
 * ### The « Save » button of the page
 *
 * Between the slider let go and the file, there is a moment. `onStatus` says `capturing` from
 * the first move until `onChange` has given the new image : **a button that keeps the choice
 * waits for `ready`**, or it would keep the image of before.
 *
 * ### Without dragging
 *
 * Two buttons move by a tenth of a second. With the keyboard, an arrow does the same, by a
 * second with Shift ; Page up and Page down by ten, Home and End go to the ends.
 *
 * ### What it needs
 *
 * An address of another site has to allow this page (CORS). Any server has to send a file in
 * pieces (`Range`), or the video cannot be moved : `unreadable`.
 *
 * {@link module:helpers/media/readVideoFrames} reads the images without a screen.
 *
 * @module components/media/VideoFramePicker
 *
 * @example
 * ```jsx
 * const [ cover  , setCover  ] = useState( null ) ;
 * const [ status , setStatus ] = useState( VIDEO_FRAME_STATUS.LOADING ) ;
 *
 * <VideoFramePicker file={ video } onChange={ setCover } onStatus={ setStatus } />
 *
 * <Button disabled={ !cover || status !== VIDEO_FRAME_STATUS.READY } onClick={ () => send( cover ) }>Save</Button>
 * ```
 */

import { useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn' ;

import sourceName from '../../helpers/media/info/sourceName' ;

import FrameStage from './framePicker/FrameStage' ;

export { VIDEO_FRAME_STATUS } from './framePicker/videoFrameStatus' ;

/**
 * @param {Object} props
 * @param {string} [props.className]
 * @param {number} [props.count=8] - How many images are proposed ; `0` for the slider alone.
 * @param {{ time : number }} [props.defaultValue] - The instant chosen before, in seconds : what `onChange` gave.
 * @param {boolean} [props.disabled]
 * @param {File|Blob} [props.file] - The video.
 * @param {string} [props.name] - The name of the image. By default, the one of the video ; its extension becomes `.jpg`.
 * @param {Function} [props.onChange] - `( { file , time , width , height } ) => void`, for each choice of the reader.
 * @param {Function} [props.onStatus] - `( status ) => void`, one of `VIDEO_FRAME_STATUS`, each time it changes : `loading` first.
 * @param {string} [props.path='components.videoFramePicker'] - i18n path of the labels.
 * @param {number} [props.size=1280] - The largest width and height of the image, in pixels ; never larger than the video.
 * @param {string} [props.src] - Its address, in place of `file`.
 * @param {number} [props.timeout=15000] - A video that takes longer to answer is `unreadable`, in milliseconds.
 * @returns {React.JSX.Element}
 */
const VideoFramePicker =
({
    className ,
    count        = 8 ,
    defaultValue ,
    disabled     = false ,
    file ,
    name ,
    onChange ,
    onStatus ,
    path         = 'components.videoFramePicker' ,
    size         = 1280 ,
    src ,
    timeout      = 15000 ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const source = file ?? src ?? null ;

    // Another video starts all over : nothing of the one before stays.
    const [ opened , setOpened ] = useState( { rank : 0 , source } ) ;

    if ( opened.source !== source )
    {
        setOpened( { rank : opened.rank + 1 , source } ) ;
    }

    return (
        <section aria-label={ labels.region ?? 'Choose an image of the video' } className={ cn( '@container' , className ) }>
            { source && opened.source === source && (
                <FrameStage
                    count    = { count }
                    disabled = { disabled }
                    key      = { opened.rank }
                    labels   = { labels }
                    name     = { name ?? sourceName( source ) }
                    onChange = { onChange }
                    onStatus = { onStatus }
                    size     = { size }
                    source   = { source }
                    time     = { defaultValue?.time }
                    timeout  = { timeout }
                />
            ) }
        </section>
    ) ;
} ;

VideoFramePicker.displayName = 'VideoFramePicker' ;

export default VideoFramePicker ;
