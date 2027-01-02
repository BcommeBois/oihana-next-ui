import { useRef } from 'react' ;

import cn from '../../../themes/helpers/cn' ;

import { END , START } from '../../../helpers/audio/trim/moveTrim' ;

import MediaWaveform from '../../players/controls/MediaWaveform' ;

/**
 * How far a key moves an edge, in seconds ; an arrow goes farther with Shift.
 */
const STEP      = 0.1 ;
const LONG_STEP = 1 ;
const PAGE_STEP = 10 ;

const KEYS =
{
    ArrowDown  : -1 ,
    ArrowLeft  : -1 ,
    ArrowRight :  1 ,
    ArrowUp    :  1 ,
    PageDown   : -1 ,
    PageUp     :  1 ,
} ;

const PAGES = [ 'PageDown' , 'PageUp' ] ;

/**
 * Each handle is outside the extract : they never cover one another, however short it is.
 */
const HANDLES =
{
    [ END   ] : { grip : 'left-0 rounded-r-field' , place : 'justify-start' , zone : '' } ,
    [ START ] : { grip : 'right-0 rounded-l-field' , place : 'justify-end' , zone : '-translate-x-full' } ,
} ;

/**
 * The sound along its length, with the extract between two handles and the rest dimmed.
 *
 * @module components/media/trimmer/TrimTrack
 *
 * @param {Object} props
 * @param {number} props.duration
 * @param {Object} props.labels
 * @param {Function} props.onMove - `( edge , seconds ) => void`.
 * @param {Function} props.onSeek - `( seconds ) => void`.
 * @param {?number[]} props.peaks
 * @param {number} props.position - What is being heard, in seconds.
 * @param {{ start : number , end : number }} props.range
 * @param {Function} props.say - `( seconds ) => string`, an edge as it is read aloud.
 */
const TrimTrack = ( { duration , labels , onMove , onSeek , peaks , position , range , say } ) =>
{
    const track = useRef( null ) ;

    // The pointer that drags, and the edge as it was when it started : no error adds up on the way.
    const drag = useRef( null ) ;

    const at = seconds => `${ seconds / duration * 100 }%` ;

    const secondsOf = pixels => pixels / ( track.current?.clientWidth || 1 ) * duration ;

    const handle = ( edge , name , limits ) =>
    {
        const value = range[ edge ] ;

        const { grip , place , zone } = HANDLES[ edge ] ;

        const stop = event =>
        {
            if ( drag.current?.id === event.pointerId )
            {
                drag.current = null ;
            }
        } ;

        return (
            <div
                aria-label     = { name }
                aria-valuemax  = { limits.max }
                aria-valuemin  = { limits.min }
                aria-valuenow  = { value }
                aria-valuetext = { say( value ) }
                className      = { cn( 'group absolute inset-y-0 flex w-6 cursor-ew-resize touch-none outline-hidden pointer-coarse:w-11' , place , zone ) }
                onKeyDown      = { event =>
                {
                    if ( event.altKey || event.ctrlKey || event.metaKey )
                    {
                        return ;
                    }

                    const way  = KEYS[ event.key ] ;
                    const step = PAGES.includes( event.key ) ? PAGE_STEP : event.shiftKey ? LONG_STEP : STEP ;
                    const to   = event.key === 'Home' ? limits.min : event.key === 'End' ? limits.max : way && value + way * step ;

                    if ( to !== undefined )
                    {
                        event.preventDefault() ;
                        onMove( edge , to ) ;
                    }
                } }
                onLostPointerCapture = { stop }
                onPointerCancel      = { stop }
                onPointerDown        = { event =>
                {
                    if ( event.button !== 0 || drag.current )
                    {
                        return ;
                    }

                    event.currentTarget.setPointerCapture( event.pointerId ) ;
                    drag.current = { from : value , id : event.pointerId , x : event.clientX } ;
                } }
                onPointerMove        = { event =>
                {
                    if ( drag.current?.id === event.pointerId )
                    {
                        onMove( edge , drag.current.from + secondsOf( event.clientX - drag.current.x ) ) ;
                    }
                } }
                onPointerUp          = { stop }
                role                 = "slider"
                style                = { { left : at( value ) } }
                tabIndex             = { 0 }
            >
                <span className={ cn( 'absolute inset-y-0 grid w-3 place-items-center bg-primary group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-primary contrasted:group-focus-visible:outline-3 group-focus-visible:outline-solid' , grip ) }>
                    <span className="h-6 w-0.5 rounded-full bg-primary-content" />
                </span>
            </div>
        ) ;
    } ;

    return (
        <div className="px-6 pointer-coarse:px-11">
            <div className="relative h-24 select-none" ref={ track }>

                { peaks
                    ? <MediaWaveform className="absolute inset-0" peaks={ peaks } progress={ 1 } />
                    : <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-selector bg-primary" /> }

                <div className="absolute inset-y-0 left-0 bg-base-100/75" style={ { width : at( range.start ) } } />
                <div className="absolute inset-y-0 right-0 bg-base-100/75" style={ { width : at( duration - range.end ) } } />

                { /* The keyboard and a reader have the button, and the edges. */ }
                <div
                    aria-hidden   = "true"
                    className     = "absolute inset-y-0 cursor-pointer border-y-2 border-primary"
                    onPointerDown = { event => event.button === 0 && onSeek( range.start + secondsOf( event.clientX - event.currentTarget.getBoundingClientRect().left ) ) }
                    style         = { { left : at( range.start ) , width : at( range.end - range.start ) } }
                />

                <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-base-content" style={ { left : at( position ) } } />

                { handle( START , labels.start ?? 'Start' , { max : range.end , min : 0 } ) }
                { handle( END   , labels.end   ?? 'End'   , { max : duration , min : range.start } ) }

            </div>
        </div>
    ) ;
} ;

TrimTrack.displayName = 'TrimTrack' ;

export default TrimTrack ;
