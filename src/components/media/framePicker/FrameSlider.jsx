import { useEffect , useRef } from 'react' ;

import { MdAdd , MdRemove } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import formatTrimTime  from '../../../helpers/audio/trim/formatTrimTime' ;
import spokenMediaTime from '../../../helpers/players/spokenMediaTime' ;

import useNumberFormat from '../../../hooks/useNumberFormat' ;

import Button from '../../Button' ;
import Range  from '../../ranges/Range' ;

/**
 * How far a key moves, in seconds ; an arrow goes farther with Shift.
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
 * The instant of the image : a slider, two buttons for a finger, and the time.
 *
 * @module components/media/framePicker/FrameSlider
 *
 * @param {Object} props
 * @param {boolean} [props.disabled]
 * @param {number} props.duration
 * @param {Object} props.labels
 * @param {Function} props.onChoose - `( seconds ) => void`, moved and chosen at once.
 * @param {Function} props.onCommit - `() => void`, let go.
 * @param {Function} props.onMove - `( seconds ) => void`, on the way.
 * @param {number} props.position
 */
const FrameSlider = ( { disabled , duration , labels , onChoose , onCommit , onMove , position } ) =>
{
    const { formatNumber , locale } = useNumberFormat() ;

    // Between the seconds and the tenths : a comma in French.
    const separator = formatNumber( 0.5 , { minimumFractionDigits : 1 } ).replace( /\d/g , '' ) ;

    const input = useRef( null ) ;

    // The browser's own `change`, sent once when the slider is let go : React's `onChange` is `input`,
    // sent at every move.
    useEffect( () =>
    {
        const node = input.current ;

        node?.addEventListener( 'change' , onCommit ) ;

        return () => node?.removeEventListener( 'change' , onCommit ) ;
    }
    , [ onCommit ] ) ;

    const clamp = seconds => Math.min( duration , Math.max( 0 , seconds ) ) ;

    const words = ( write , ...rest ) => format( labels.position ?? '{0} of {1}' , write( position , ...rest ) , write( duration , ...rest ) ) ;

    const onKeyDown = event =>
    {
        if ( event.altKey || event.ctrlKey || event.metaKey )
        {
            return ;
        }

        const way  = KEYS[ event.key ] ;
        const step = PAGES.includes( event.key ) ? PAGE_STEP : event.shiftKey ? LONG_STEP : STEP ;
        const to   = event.key === 'Home' ? 0 : event.key === 'End' ? duration : way && position + way * step ;

        if ( to !== undefined )
        {
            event.preventDefault() ;
            onMove( clamp( to ) ) ;
        }
    } ;

    const button = ( icon , name , way ) => (
        <Button
            aria-label = { name }
            disabled   = { disabled || clamp( position + way * STEP ) === position }
            icon       = { icon }
            onClick    = { () => onChoose( clamp( position + way * STEP ) ) }
            shape      = "square"
            size       = "sm"
            style      = "ghost"
        />
    ) ;

    return (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            { button( MdRemove , labels.back ?? 'A tenth of a second back' , -1 ) }
            <Range
                aria-label      = { labels.moment ?? 'Moment' }
                aria-valuetext  = { words( spokenMediaTime , locale , 1 ) }
                className       = "min-w-0 grow basis-48"
                color           = "primary"
                disabled        = { disabled }
                max             = { duration }
                min             = { 0 }
                onBlur          = { onCommit }
                onChange        = { onMove }
                onKeyDown       = { onKeyDown }
                onKeyUp         = { onCommit }
                onPointerCancel = { onCommit }
                rangeRef        = { input }
                size            = "xs"
                step            = { STEP }
                value           = { position }
            />
            { button( MdAdd , labels.forward ?? 'A tenth of a second forward' , 1 ) }
            <span className="ms-auto text-sm tabular-nums">{ words( formatTrimTime , separator ) }</span>
        </div>
    ) ;
} ;

FrameSlider.displayName = 'FrameSlider' ;

export default FrameSlider ;
