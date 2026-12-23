'use client' ;

import { useMemo } from 'react' ;

import cn from '../../../themes/helpers/cn' ;

import resamplePeaks from '../../../helpers/audio/resamplePeaks' ;

import useBarCount from '../hooks/useBarCount' ;

import WaveBars from './WaveBars' ;

/**
 * The waveform of a sound : one bar for each moment, high where it is loud, the
 * part already heard in colour. A drawing, nothing more : in
 * {@link module:components/players/controls/MediaTimeSlider}, the slider is on it.
 *
 * It fills the box it is given, and has as many bars as there is room for.
 *
 * @module components/players/controls/MediaWaveform
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {number[]} props.peaks - From `0` to `1`.
 * @param {string} [props.playedClassName='text-primary'] - The colour of the part already heard. The rest has the one of the text around, lighter.
 * @param {number} [props.progress=0] - The part already heard, from `0` to `1`.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaWaveform className="h-10" peaks={ peaks } progress={ media.currentTime / media.duration } />
 * ```
 */
const MediaWaveform = ( { className , peaks , playedClassName = 'text-primary' , progress = 0 } ) =>
{
    const [ ref , count ] = useBarCount() ;

    const bars = useMemo( () => <WaveBars levels={ resamplePeaks( peaks , count ) } /> , [ count , peaks ] ) ;

    const rest = ( 1 - Math.min( 1 , Math.max( 0 , progress ) ) ) * 100 ;

    return (
        <div aria-hidden="true" className={ cn( 'relative' , className ) } ref={ ref }>
            <div className="size-full opacity-35">{ bars }</div>
            <div className={ cn( 'absolute inset-0' , playedClassName ) } style={ { clipPath : `inset(0 ${ rest.toFixed( 2 ) }% 0 0)` } }>{ bars }</div>
        </div>
    ) ;
} ;

export default MediaWaveform ;
