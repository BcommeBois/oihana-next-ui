'use client' ;

/**
 * AudioRecorder — a voice note, as a field of a form.
 *
 * A button, then the voice drawn while it speaks, with a pause ; then the note in a
 * player, to be listened to, done again or removed. Nothing leaves by itself : with
 * `name`, the file goes with the form, and `onChange` has it in any case.
 *
 * - **Done again, the former note stays until the new one is finished** : cancelling gives it back.
 * - **The drawing says the microphone works** : flat for three seconds, a sentence says so.
 * - An MP4 when the browser records one, else an Ogg, else a WebM. Its length and its
 *   waveform come with it : a file written by a browser does not always say its length.
 * - The microphone is open while it records, and closed after. It goes on in another tab.
 *   Cut by the system, what was said is kept.
 *
 * - **`onStatus` says where it stands**, for the page to keep its window open while one speaks. `onChange` comes
 *   first, then `idle` : the page never sees an instant with no recording and no note.
 *
 * - **With `trim`, a « Cut » button removes the start and the end of the note** : `onChange` gets the new one, with its
 *   length and its waveform. Cut again, it opens from the whole note. It needs the optional `mediabunny`.
 *
 * To draw it all yourself : {@link module:hooks/useAudioRecorder}.
 *
 * 🚨 HTTPS only, `localhost` aside, and never on a site that sends `Permissions-Policy: microphone=()`.
 *
 * @module components/media/AudioRecorder
 *
 * @example
 * ```jsx
 * <AudioRecorder label="Voice note" name="note" onChange={ setNote } />
 *
 * // The window stays open while one speaks
 * <AudioRecorder onChange={ setNote } onStatus={ setStatus } />
 * <Modal disableEscapeKeyDown={ status !== RECORDER_STATUS.IDLE }>…</Modal>
 *
 * // One minute at most
 * <AudioRecorder label="Message" maxDuration={ 60 } onChange={ setNote } />
 * ```
 */

import { useEffect , useId , useRef , useState } from 'react' ;

import { MdContentCut , MdMic , MdMicOff , MdPause , MdStop } from 'react-icons/md' ;

import FieldTitle from '../labels/FieldTitle' ;

import cn from '../../themes/helpers/cn' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useAudioRecorder , { RECORDER_STATUS } from '../../hooks/useAudioRecorder' ;
import useValue         from '../../hooks/useValue' ;

import { RECORDING_ENDS } from '../../helpers/audio/createRecording' ;
import formatMediaTime    from '../../helpers/players/formatMediaTime' ;

import Button      from '../Button' ;
import AudioPlayer from '../players/AudioPlayer' ;

import ErrorLine from './ErrorLine' ;

import LiveWaveform from './recorder/LiveWaveform' ;
import useFileTrim  from './trimmer/useFileTrim' ;

const { BUSY , DENIED , ERROR , IDLE , INSECURE , NO_DEVICE , PAUSED , RECORDING , STARTING , UNSUPPORTED } = RECORDER_STATUS ;

const SENTENCES =
{
    [ BUSY        ] : 'Another application is using the microphone. Close it, then try again.' ,
    [ DENIED      ] : 'The microphone is blocked. Allow it in the settings of the browser or of the computer, then try again.' ,
    [ ERROR       ] : 'The recording could not start.' ,
    [ INSECURE    ] : 'The microphone needs a secure address (HTTPS).' ,
    [ NO_DEVICE   ] : 'No microphone was found.' ,
    [ UNSUPPORTED ] : 'This browser cannot record a sound.' ,
} ;

/**
 * Trying again would change nothing.
 */
const FINAL = [ INSECURE , UNSUPPORTED ] ;

const NOTICES =
{
    [ RECORDING_ENDS.CUT   ] : 'The microphone was cut. What was said before is kept.' ,
    [ RECORDING_ENDS.LIMIT ] : 'The longest length is reached. The note is kept.' ,
} ;

const FRAME = 'flex flex-wrap items-center gap-x-4 gap-y-3 rounded-box border border-base-300 bg-base-100 p-3' ;

/**
 * Tells the page each status once, whatever it renders in between.
 */
const useStatusListener = ( status , onStatus ) =>
{
    const latest = useRef( onStatus ) ;
    const told   = useRef( IDLE ) ;

    useEffect( () =>
    {
        latest.current = onStatus ;
    } ) ;

    useEffect( () =>
    {
        if ( told.current !== status )
        {
            told.current = status ;
            latest.current?.( status ) ;
        }
    }
    , [ status ] ) ;

    // Gone in the middle : nothing is recorded any more, and the page would wait for ever.
    useEffect( () => () =>
    {
        if ( told.current !== IDLE )
        {
            told.current = IDLE ;
            latest.current?.( IDLE ) ;
        }
    }
    , [] ) ;
} ;

/**
 * An address for a file, released when another comes.
 */
const useFileUrl = ( file ) =>
{
    const [ url , setUrl ] = useState( null ) ;

    useEffect( () =>
    {
        if ( !file )
        {
            setUrl( null ) ;
            return undefined ;
        }

        const address = URL.createObjectURL( file ) ;

        setUrl( address ) ;

        return () => URL.revokeObjectURL( address ) ;
    }
    , [ file ] ) ;

    return url ;
} ;

/**
 * @param {Object} props
 * @param {number} [props.bitrate=64000] - In bits per second : half a megabyte for each minute.
 * @param {string} [props.className]
 * @param {?{ duration : number , file : File , peaks? : number[] }} [props.defaultValue=null] - The note at first (uncontrolled).
 * @param {boolean} [props.disabled=false]
 * @param {React.ReactNode} [props.error] - A message under the field, in place of `helper`.
 * @param {React.ReactNode} [props.helper]
 * @param {React.ReactNode} [props.label]
 * @param {?number} [props.maxDuration=300] - In seconds : it stops there, and the note is kept. `null` for no end.
 * @param {string} [props.name] - The name of the file in the form.
 * @param {Function} [props.onChange] - `( note ) => void`, with `{ duration , file , peaks }`, or `null` once removed.
 * @param {Function} [props.onStatus] - `( status ) => void`, each time the status changes, never at mount : one of `RECORDER_STATUS`, from {@link module:hooks/useAudioRecorder}. At the end of a note, after `onChange`. Taken out of the page in the middle, it gives `idle`.
 * @param {string} [props.path='components.audioRecorder'] - i18n path of the labels.
 * @param {string} [props.size='md'] - The size of the button.
 * @param {boolean|Object} [props.trim=false] - A button to cut the note ; an object for the props of {@link module:components/media/AudioTrimmerModal}.
 * @param {?{ duration : number , file : File , peaks? : number[] }} [props.value] - The note (controlled).
 * @returns {React.JSX.Element}
 */
const AudioRecorder =
({
    bitrate ,
    className ,
    defaultValue = null ,
    disabled     = false ,
    error ,
    helper ,
    label ,
    maxDuration  = 300 ,
    name ,
    onChange ,
    onStatus ,
    path         = 'components.audioRecorder' ,
    size         = 'md' ,
    trim         = false ,
    value : valueFromProps ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const labelId   = useId() ;
    const messageId = useId() ;

    const formRef  = useRef( null ) ;
    const startRef = useRef( null ) ;
    const stopRef  = useRef( null ) ;

    // The buttons take the place of one another : the focus goes to the next one, once for each press.
    const follows = useRef( false ) ;

    const [ note   , setNote   ] = useValue( defaultValue , valueFromProps , onChange ) ;
    const [ notice , setNotice ] = useState( null ) ;

    const recorder = useAudioRecorder(
    {
        bitrate ,
        maxDuration ,
        onRecord : ( recorded , reason ) =>
        {
            setNotice( reason ) ;
            setNote( recorded ) ;
        } ,
    } ) ;

    const { elapsed , levels , silent , status } = recorder ;

    const idle   = status === IDLE ;
    const active = status === RECORDING || status === PAUSED ;
    const failed = SENTENCES[ status ] !== undefined ;

    useStatusListener( status , onStatus ) ;

    const trimming = useFileTrim( trim ) ;

    const url = useFileUrl( note?.file ) ;

    // The file, in the hidden input a form sends.
    useEffect( () =>
    {
        if ( !name || !formRef.current || typeof DataTransfer !== 'function' )
        {
            return ;
        }

        try
        {
            const transfer = new DataTransfer() ;

            if ( note )
            {
                transfer.items.add( note.file ) ;
            }

            formRef.current.files = transfer.files ;
        }
        catch
        {
            // A browser that cannot build a file list : the note still reaches onChange.
        }
    }
    , [ name , note ] ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: `note` is read by no line, a note removed changes the buttons too
    useEffect( () =>
    {
        const next = active ? stopRef.current : idle ? startRef.current : null ;

        if ( follows.current && next )
        {
            follows.current = false ;
            next.focus() ;
        }
    }
    , [ active , idle , note ] ) ;

    const press = action => () =>
    {
        follows.current = true ;
        action() ;
    } ;

    const start = press( () =>
    {
        setNotice( null ) ;
        recorder.start() ;
    } ) ;

    const cancel = press( recorder.cancel ) ;

    const remove = press( () =>
    {
        setNotice( null ) ;
        setNote( null ) ;
    } ) ;

    const cut = async () =>
    {
        const result = await trimming.ask( note.file , note ) ;

        // The whole note comes back when nothing was cut : it has not changed.
        if ( result && result.file !== note.file )
        {
            const { duration , file , peaks } = result ;

            setNotice( null ) ;
            setNote( { duration , file , peaks } ) ;
        }
    } ;

    const said = status === RECORDING
        ? labels.recording ?? 'Recording'
        : status === PAUSED
        ? labels.paused ?? 'Paused'
        : idle && note
        ? labels.recorded ?? 'The note is recorded.'
        : '' ;

    return (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset draws a frame and a legend this field does not have.
        <div
            aria-describedby = { error || helper ? messageId : undefined }
            aria-label       = { label ? undefined : labels.region ?? 'Voice note' }
            aria-labelledby  = { label ? labelId : undefined }
            className        = { cn( 'flex flex-col gap-3' , className ) }
            data-status      = { status }
            role             = "group"
        >
            { label && <FieldTitle as="span" id={ labelId }>{ label }</FieldTitle> }

            { idle && !note && (
                <div>
                    <Button color="primary" disabled={ disabled } icon={ MdMic } onClick={ start } ref={ startRef } size={ size }>{ labels.record ?? 'Record' }</Button>
                </div>
            ) }

            { status === STARTING && (
                <div className={ FRAME }>
                    <span aria-hidden="true" className="loading loading-spinner loading-sm" />
                    <span className="min-w-0 flex-1 text-sm" role="status">{ labels.starting ?? 'Opening the microphone…' }</span>
                    <Button onClick={ cancel } size="sm" style="ghost">{ labels.cancel ?? 'Cancel' }</Button>
                </div>
            ) }

            { failed && (
                <div className={ FRAME }>
                    <MdMicOff aria-hidden="true" className="size-6 shrink-0 text-error" />
                    <p className="min-w-48 flex-1 text-sm" role="alert">{ labels.errors?.[ status ] ?? SENTENCES[ status ] }</p>
                    <div className="ms-auto flex gap-2">
                        <Button onClick={ cancel } size="sm" style="ghost">{ labels.close ?? 'Close' }</Button>
                        { !FINAL.includes( status ) && <Button onClick={ start } size="sm" style="outline">{ labels.retry ?? 'Try again' }</Button> }
                    </div>
                </div>
            ) }

            { active && (
                <div className={ FRAME }>
                    <div className="flex min-w-48 flex-1 items-center gap-3">
                        <span aria-hidden="true" className={ cn( 'size-3 shrink-0 rounded-full bg-error' , status === RECORDING ? 'motion-safe:animate-pulse' : 'opacity-40' ) } />
                        <span className="shrink-0 text-sm tabular-nums">
                            { formatMediaTime( elapsed ) }
                            { maxDuration ? <span className="text-muted">{ ` / ${ formatMediaTime( maxDuration ) }` }</span> : null }
                        </span>
                        <LiveWaveform className={ cn( 'h-10 min-w-0 flex-1 text-primary' , status === PAUSED && 'opacity-40' ) } levels={ levels } />
                    </div>
                    <div className="ms-auto flex items-center gap-2">
                        <Button onClick={ cancel } size="sm" style="ghost">{ labels.cancel ?? 'Cancel' }</Button>
                        { status === PAUSED
                            ? <Button icon={ MdMic } onClick={ recorder.resume } size="sm" style="outline">{ labels.resume ?? 'Resume' }</Button>
                            : <Button icon={ MdPause } onClick={ recorder.pause } size="sm" style="outline">{ labels.pause ?? 'Pause' }</Button> }
                        <Button color="primary" icon={ MdStop } onClick={ press( recorder.stop ) } ref={ stopRef } size="sm">{ labels.stop ?? 'Finish' }</Button>
                    </div>
                </div>
            ) }

            { active && silent && status === RECORDING && <p className="text-sm text-warning-content bg-warning rounded-field px-3 py-2" role="status">{ labels.silent ?? 'You cannot be heard. Check the microphone.' }</p> }

            { idle && note && (
                <div className={ FRAME }>
                    { url && <AudioPlayer className="min-w-48 flex-1" compact duration={ note.duration } peaks={ note.peaks } src={ url } title={ labels.note ?? 'The note' } waveform={ !note.peaks } /> }
                    <div className="ms-auto flex flex-wrap items-center justify-end gap-2">
                        <Button disabled={ disabled } onClick={ remove } size="sm" style="ghost">{ labels.remove ?? 'Remove' }</Button>
                        { trim && <Button disabled={ disabled } icon={ MdContentCut } onClick={ cut } size="sm" style="outline">{ labels.trim ?? 'Cut' }</Button> }
                        <Button disabled={ disabled } icon={ MdMic } onClick={ start } ref={ startRef } size="sm" style="outline">{ labels.again ?? 'Do it again' }</Button>
                    </div>
                </div>
            ) }

            { idle && note && NOTICES[ notice ] && <p className="text-sm text-muted" role="status">{ labels.notices?.[ notice ] ?? NOTICES[ notice ] }</p> }

            { trimming.failed && <ErrorLine className="text-sm" role="alert">{ labels.trimFailed ?? 'The window that cuts could not open. Try again.' }</ErrorLine> }

            <p aria-live="polite" className="sr-only">{ said }</p>

            { name && <input className="hidden" name={ name } ref={ formRef } tabIndex={ -1 } type="file" /> }

            { trimming.modal }

            { error && <ErrorLine id={ messageId }>{ error }</ErrorLine> }

            { !error && helper && <p className="text-xs text-muted" id={ messageId }>{ helper }</p> }
        </div>
    ) ;
} ;

AudioRecorder.displayName = 'AudioRecorder' ;

export default AudioRecorder ;
