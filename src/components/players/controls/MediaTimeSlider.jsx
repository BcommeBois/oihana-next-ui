'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import useNumberFormat from '../../../hooks/useNumberFormat' ;

import cn from '../../../themes/helpers/cn' ;

import spokenMediaTime from '../../../helpers/players/spokenMediaTime' ;

import handlePlayerKey from '../../../helpers/players/handlePlayerKey' ;

import { KEYS_ATTRIBUTE , PLAYER_KEY_ZONES , TIME_KEYS } from '../../../helpers/players/playerKeyAction' ;

import Range from '../../ranges/Range' ;

/**
 * The finest move of the slider, in seconds.
 * @type {number}
 */
const STEP = 0.1 ;

/**
 * The time slider of a player, with the part already loaded behind it.
 *
 * Dragged, it follows the finger and the player only jumps when it is let go :
 * a jump asks the server for another piece of the file, and one per pixel would
 * be dozens of them. Off while the duration is not known.
 *
 * The arrows skip 5 seconds, as in the whole player, and Home and End go to the
 * ends : a slider alone would move by a tenth of a second.
 *
 * @module components/players/controls/MediaTimeSlider
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {string} [props.color='primary'] - A colour of {@link module:components/ranges/Range}.
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {Function} [props.onDraggingChange] - `( dragging ) => void`.
 * @param {string} [props.path='components.player']
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaTimeSlider className="flex-1" media={ media } />
 * ```
 */
const MediaTimeSlider = ( { className , color = 'primary' , media , onDraggingChange , path = 'components.player' } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { locale } = useNumberFormat() ;

    const { bufferedEnd , currentTime , duration , seek } = media ;

    const input = useRef( null ) ;

    // Where the finger is, until it is let go ; `null` the rest of the time.
    const draft = useRef( null ) ;

    const [ dragged , setDragged ] = useState( null ) ;

    const told = useRef( onDraggingChange ) ;

    useEffect( () =>
    {
        told.current = onDraggingChange ;
    } ) ;

    const release = useCallback( () =>
    {
        if ( draft.current === null )
        {
            return ;
        }

        seek( draft.current ) ;

        draft.current = null ;
        setDragged( null ) ;
        told.current?.( false ) ;
    }
    , [ seek ] ) ;

    // The browser's own `change`, sent once when the slider is let go : React's `onChange` is `input`,
    // sent at every move.
    useEffect( () =>
    {
        const node = input.current ;

        node?.addEventListener( 'change' , release ) ;

        return () => node?.removeEventListener( 'change' , release ) ;
    }
    , [ release ] ) ;

    const onChange = value =>
    {
        if ( draft.current === null )
        {
            told.current?.( true ) ;
        }

        draft.current = value ;
        setDragged( value ) ;
    } ;

    const onKeyDown = event =>
    {
        if ( event.key in TIME_KEYS )
        {
            handlePlayerKey( event , media ) ;
        }
    } ;

    const known    = duration !== null && duration > 0 ;
    const position = dragged ?? currentTime ;

    const spoken = known
        ? format( labels.positionValue ?? '{0} of {1}' , spokenMediaTime( position , locale ) , spokenMediaTime( duration , locale ) )
        : undefined ;

    return (
        <div className={ cn( 'relative flex items-center' , className ) } { ...{ [ KEYS_ATTRIBUTE ] : PLAYER_KEY_ZONES.TIME } }>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 h-2 overflow-hidden rounded-selector bg-current/25">
                <div className="h-full bg-current/35" style={ { width : known ? `${ Math.min( 100 , bufferedEnd / duration * 100 ) }%` : 0 } } />
            </div>
            <Range
                aria-label      = { labels.position ?? 'Position' }
                aria-valuetext  = { spoken }
                className       = "relative w-full"
                color           = { color }
                disabled        = { !known }
                max             = { known ? duration : 1 }
                min             = { 0 }
                onBlur          = { release }
                onChange        = { onChange }
                onKeyDown       = { onKeyDown }
                onPointerCancel = { release }
                onPointerUp     = { release }
                rangeClassName  = "block [--range-bg:transparent]"
                rangeRef        = { input }
                size            = "xs"
                step            = { STEP }
                value           = { known ? Math.min( position , duration ) : 0 }
            />
        </div>
    ) ;
} ;

export default MediaTimeSlider ;
