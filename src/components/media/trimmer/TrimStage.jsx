import { useEffect , useImperativeHandle , useRef , useState } from 'react' ;

import { MdPause , MdPlayArrow } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import formatTrimTime               from '../../../helpers/audio/trim/formatTrimTime' ;
import moveTrim , { END , START }   from '../../../helpers/audio/trim/moveTrim' ;
import readPeaks                    from '../../../helpers/audio/readPeaks' ;
import trimSound                    from '../../../helpers/audio/trimSound' ;

import useMediaElement from '../../../hooks/useMediaElement' ;
import useNumberFormat from '../../../hooks/useNumberFormat' ;

import Button from '../../Button' ;

import TrimField       from './TrimField' ;
import TrimTrack       from './TrimTrack' ;
import useTrimPlayback from './useTrimPlayback' ;

/**
 * An edge this close to the one of the sound, in seconds, cuts nothing.
 */
const NEARLY = 0.05 ;

/**
 * How long the edges rest before the extract is read aloud, in milliseconds.
 */
const SAID_AFTER = 600 ;

const round = seconds => Math.round( seconds * 1000 ) / 1000 ;

/**
 * The sound once it is read : its track, the listening, and the two edges.
 *
 * @module components/media/trimmer/TrimStage
 *
 * @param {Object} props - Those of {@link module:components/media/AudioTrimmer}, and :
 * @param {Object} props.labels
 * @param {{ duration : number , file : File|Blob , peaks : ?number[] , url : string }} props.source
 */
const TrimStage = ( { defaultValue , labels , minDuration , onChange , ref , source } ) =>
{
    const { duration , file , peaks , url } = source ;

    const limits = { duration , min : Math.min( minDuration , duration ) } ;

    const [ range , setRange ] = useState( () => moveTrim( moveTrim( { end : duration , start : 0 } , END , defaultValue?.end ?? duration , limits ) , START , defaultValue?.start ?? 0 , limits ) ) ;
    const [ said  , setSaid  ] = useState( '' ) ;

    const audio = useRef( null ) ;
    const media = useMediaElement( audio , { exclusive : true } ) ;

    const { playing , position , seek , toggle } = useTrimPlayback( audio , media , range ) ;

    const { formatNumber } = useNumberFormat() ;

    // Between the seconds and the tenths : a comma in French.
    const separator = formatNumber( 0.5 , { minimumFractionDigits : 1 } ).replace( /\d/g , '' ) ;

    const say = seconds => formatTrimTime( seconds , separator ) ;

    const { end , start } = range ;

    const whole = start < NEARLY && duration - end < NEARLY ;

    const move = ( edge , to ) =>
    {
        const next = moveTrim( range , edge , to , limits ) ;

        setRange( next ) ;

        // Playing out of the extract : back to its start.
        if ( playing && ( position < next.start || position > next.end ) )
        {
            media.seek( next.start ) ;
        }
    } ;

    const reset = () => setRange( { end : duration , start : 0 } ) ;

    // The host's function may be new at every render, the extract is not.
    const latest = useRef( null ) ;
    useEffect( () =>
    {
        latest.current = onChange ;
    } ) ;

    useEffect( () =>
    {
        latest.current?.( { end : round( end ) , start : round( start ) } ) ;
    }
    , [ end , start ] ) ;

    const words = format( labels.extract ?? 'Extract : {0} of {1}' , say( end - start ) , say( duration ) ) ;

    useEffect( () =>
    {
        const timer = setTimeout( () => setSaid( words ) , SAID_AFTER ) ;
        return () => clearTimeout( timer ) ;
    }
    , [ words ] ) ;

    useImperativeHandle( ref , () => (
    {
        reset ,
        trim : async () =>
        {
            media.pause() ;

            const edges = { end : round( end ) , start : round( start ) } ;

            // Written again for nothing otherwise.
            if ( whole )
            {
                return { ...edges , duration , file , peaks : peaks ?? undefined } ;
            }

            const cut = await trimSound( file , edges ) ;

            return { ...edges , ...cut , peaks : peaks ? await readPeaks( cut.file ).catch( () => undefined ) : undefined } ;
        } ,
    } ) ) ;

    return (
        <div className="flex flex-col gap-4 py-4">

            { /* biome-ignore lint/a11y/useMediaCaption: a sound of the reader, which has no captions. */ }
            <audio preload="auto" ref={ audio } src={ url } />

            <TrimTrack duration={ duration } labels={ labels } onMove={ move } onSeek={ seek } peaks={ peaks } position={ position } range={ range } say={ say } />

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4">
                <Button icon={ playing ? MdPause : MdPlayArrow } onClick={ toggle } size="sm" style="outline">
                    { playing ? labels.pause ?? 'Pause' : labels.listen ?? 'Listen to the extract' }
                </Button>
                <span className="text-sm tabular-nums">{ words }</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4">
                <TrimField label={ labels.start ?? 'Start' } onChange={ seconds => move( START , seconds ) } separator={ separator } value={ start }>
                    <Button onClick={ () => move( START , position ) } size="sm" style="ghost">{ labels.startHere ?? 'Start here' }</Button>
                </TrimField>
                <TrimField label={ labels.end ?? 'End' } onChange={ seconds => move( END , seconds ) } separator={ separator } value={ end }>
                    <Button onClick={ () => move( END , position ) } size="sm" style="ghost">{ labels.endHere ?? 'End here' }</Button>
                </TrimField>
                <Button className="ms-auto" disabled={ whole } onClick={ reset } size="sm" style="ghost">{ labels.reset ?? 'The whole sound' }</Button>
            </div>

            <span aria-live="polite" className="sr-only">{ said }</span>

        </div>
    ) ;
} ;

TrimStage.displayName = 'TrimStage' ;

export default TrimStage ;
