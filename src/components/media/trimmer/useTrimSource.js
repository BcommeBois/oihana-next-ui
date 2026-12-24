import { useEffect , useState } from 'react' ;

import fetchFile                       from '../../../helpers/files/fetchFile' ;
import mediaKind , { MEDIA_KINDS }     from '../../../helpers/files/mediaKind' ;
import readMediaInfo , { MEDIA_FACTS } from '../../../helpers/media/readMediaInfo' ;

import { NO_ADDRESS , UNREADABLE , WRONG_FORMAT } from '../../../helpers/audio/trim/SoundTrimError' ;

const NOTHING = Object.freeze( { duration : null , file : null , peaks : null , reason : null , url : null } ) ;

/**
 * What is known of a sound before it is cut.
 */
const readSound = async ( file , known , signal ) =>
{
    if ( known.duration > 0 && known.peaks?.length > 0 )
    {
        return known ;
    }

    const info = await readMediaInfo( file , { read : [ MEDIA_FACTS.DURATION , MEDIA_FACTS.PEAKS ] , signal } ) ;

    // A WebM and an MP4 may hold a voice alone : they are opened to know.
    const kind = info.kind ?? mediaKind( { fileName : file.name , type : file.type } ) ;

    if ( info.playable !== false && kind !== MEDIA_KINDS.AUDIO )
    {
        return { reason : WRONG_FORMAT } ;
    }

    const duration = known.duration > 0 ? known.duration : info.duration ;

    return duration > 0 ? { duration , peaks : known.peaks ?? info.peaks ?? null } : { reason : UNREADABLE } ;
} ;

/**
 * The sound to cut : its file, its length, its waveform, and an address to listen to it.
 * An address is fetched first, for its file is needed.
 *
 * @module components/media/trimmer/useTrimSource
 *
 * @param {?File|Blob} file
 * @param {?string} src
 * @param {{ duration? : number , peaks? : number[] }} known - What the host knows already : with both, the sound is not read.
 * @returns {{ duration : ?number , file : ?File|Blob , peaks : ?number[] , reason : ?string , url : ?string }} `reason` is the one of a `SoundTrimError`.
 */
const useTrimSource = ( file , src , known ) =>
{
    const [ source , setSource ] = useState( NOTHING ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: what is known comes with the sound, and does not change without it.
    useEffect( () =>
    {
        const controller = new AbortController() ;

        const { signal } = controller ;

        let url ;

        const refuse = reason => !signal.aborted && setSource( { ...NOTHING , reason } ) ;

        const show = async given =>
        {
            const { reason , ...read } = await readSound( given , known , signal ) ;

            if ( reason )
            {
                refuse( reason ) ;
            }
            else if ( !signal.aborted )
            {
                url = URL.createObjectURL( given ) ;
                setSource( { ...NOTHING , ...read , file : given , url } ) ;
            }
        } ;

        setSource( NOTHING ) ;

        if ( file )
        {
            show( file ).catch( () => refuse( UNREADABLE ) ) ;
        }
        else if ( src )
        {
            fetchFile( src , { name : 'sound' , signal } )
                .then( given => show( given ).catch( () => refuse( UNREADABLE ) ) , () => refuse( NO_ADDRESS ) ) ;
        }

        return () =>
        {
            controller.abort() ;

            if ( url )
            {
                URL.revokeObjectURL( url ) ;
            }
        } ;
    }
    , [ file , src ] ) ;

    return source ;
} ;

export default useTrimSource ;
