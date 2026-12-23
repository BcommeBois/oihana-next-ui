'use client' ;

import { useEffect , useState } from 'react' ;

import readPeaks from '../../../helpers/audio/readPeaks' ;

/**
 * The longest sound whose waveform the browser works out by itself, in seconds.
 * @type {number}
 */
export const WAVEFORM_MAX_DURATION = 600 ;

/**
 * The waveform of a sound : the one given, else the one read in the file when
 * asked for. Reading takes the whole file, so it waits for the first play, and
 * leaves a long sound alone. When it fails, there is no waveform, and that is all.
 *
 * @module components/players/hooks/useWaveform
 *
 * @param {React.RefObject<HTMLAudioElement>} audio
 * @param {import('../../../helpers/players/readMediaState').MediaState} state
 * @param {Object} options
 * @param {string} options.address - The file : another one has another waveform.
 * @param {number[]} [options.peaks] - The one the host knows.
 * @param {boolean|{ maxDuration : number }} [options.waveform]
 * @returns {?number[]} `null` when there is none, or not yet.
 *
 * @example
 * ```jsx
 * const peaks = useWaveform( audioRef , media , { address : src , waveform : true } ) ;
 * ```
 */
const useWaveform = ( audio , { duration , paused } , { address , peaks , waveform } ) =>
{
    const [ read , setRead ]       = useState( null ) ;
    const [ started , setStarted ] = useState( null ) ;

    if ( !paused && started !== address )
    {
        setStarted( address ) ;
    }

    const given  = peaks?.length > 0 ;
    const max    = waveform?.maxDuration ?? WAVEFORM_MAX_DURATION ;
    const wanted = Boolean( waveform ) && !given && started === address && duration !== null && duration <= max ;

    useEffect( () =>
    {
        // The one the browser chose, among several formats.
        const source = wanted ? audio.current?.currentSrc : null ;

        if ( !source )
        {
            return ;
        }

        const controller = new AbortController() ;

        readPeaks( source , { signal : controller.signal } )
            .then( values => setRead( { address , values } ) )
            .catch( () => null ) ;

        return () => controller.abort() ;
    }
    , [ address , audio , wanted ] ) ;

    if ( given )
    {
        return peaks ;
    }

    return wanted && read?.address === address && read.values.length > 0 ? read.values : null ;
} ;

export default useWaveform ;
