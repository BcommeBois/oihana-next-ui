'use client' ;

/**
 * AudioTrimmer — keeps an extract of a sound, its start and its end cut, as a new file.
 * **The original is not touched.**
 *
 * The whole waveform is shown, with the extract between two handles and the rest dimmed :
 * what goes is always seen. {@link module:components/media/AudioTrimmerModal} is the same
 * in a dialog, with its buttons.
 *
 * ### Without dragging
 *
 * « Start here » and « End here » put an edge where the listening is : the easiest with a
 * finger. The two fields take a time, `1:03.2`, and the arrows move a handle by a tenth of a
 * second, by a second with Shift, by ten with Page up and Page down.
 *
 * ### The file
 *
 * `ref.current.trim()` gives it, with what was done : `{ file , start , end , duration ,
 * peaks }`. The rules are those of {@link module:helpers/audio/trimSound} : nothing is
 * encoded again, what is cut is not in the file any more, and an extract is a little
 * shorter than asked, by a few hundredths of a second in most formats. When nothing was
 * cut, it is the original.
 *
 * Keep `start` and `end` with the original to open the same extract again (`defaultValue`).
 *
 * A sound of more than 30 minutes has a plain bar in place of its waveform.
 *
 * It needs the optional `mediabunny`, loaded when it cuts.
 *
 * @module components/media/AudioTrimmer
 *
 * @example
 * ```jsx
 * const trimmer = useRef( null ) ;
 *
 * <AudioTrimmer file={ note } ref={ trimmer } />
 *
 * <Button onClick={ async () => send( ( await trimmer.current.trim() ).file ) }>Cut</Button>
 * ```
 */

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn' ;

import trimErrors    from './trimmer/trimErrors' ;
import TrimStage     from './trimmer/TrimStage' ;
import useTrimSource from './trimmer/useTrimSource' ;

/**
 * @param {Object} props
 * @param {string} [props.className]
 * @param {{ start? : number , end? : number }} [props.defaultValue] - The extract at first, in seconds : what `trim()` or `onChange` gave.
 * @param {number} [props.duration] - The length of the sound, when it is known. With `peaks` too, the sound is not read again.
 * @param {File|Blob} [props.file] - The sound.
 * @param {number} [props.minDuration=1] - The shortest extract, in seconds.
 * @param {Function} [props.onChange] - `( { start , end } ) => void`, on every move and once at first.
 * @param {string} [props.path='components.audioTrimmer'] - i18n path of the labels.
 * @param {number[]} [props.peaks] - Its waveform, from `0` to `1`, when it is known.
 * @param {React.Ref} [props.ref] - `trim()`, a promise of the file, rejected with a `SoundTrimError` ; `reset()`. `null` until the sound is read.
 * @param {string} [props.src] - Its address, in place of `file`. The server of another site has to allow this page (CORS).
 * @returns {React.JSX.Element}
 */
const AudioTrimmer =
({
    className ,
    defaultValue ,
    duration ,
    file ,
    minDuration = 1 ,
    onChange ,
    path        = 'components.audioTrimmer' ,
    peaks ,
    ref ,
    src ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const source = useTrimSource( file , src , { duration , peaks } ) ;

    const { reason , url } = source ;

    return (
        <section
            aria-busy  = { ( Boolean( file ?? src ) && !reason && !url ) || undefined }
            aria-label = { labels.region ?? 'Cut the sound' }
            className  = { cn( 'flex min-h-48 flex-col justify-center bg-base-100' , className ) }
        >
            { reason && <p className="m-auto max-w-prose p-6 text-center text-sm text-base-content/70" role="alert">{ labels.errors?.[ reason ] ?? trimErrors[ reason ] }</p> }

            { Boolean( file ?? src ) && !reason && !url && <span aria-hidden="true" className="loading loading-spinner loading-lg m-auto text-primary" /> }

            { url && <TrimStage defaultValue={ defaultValue } key={ url } labels={ labels } minDuration={ minDuration } onChange={ onChange } ref={ ref } source={ source } /> }
        </section>
    ) ;
} ;

AudioTrimmer.displayName = 'AudioTrimmer' ;

export default AudioTrimmer ;
