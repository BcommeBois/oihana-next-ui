'use client' ;

import cn from '../../../themes/helpers/cn' ;

import usePrefersReducedMotion from '../../../themes/hooks/usePrefersReducedMotion' ;

import WaveBars    from '../../players/controls/WaveBars' ;
import useBarCount from '../../players/hooks/useBarCount' ;

/**
 * The waveform of what is being said : the bars come from the right. For a reader who
 * asked for less motion, the level of now alone, in place. A drawing, nothing more.
 *
 * @module components/media/recorder/LiveWaveform
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {number[]} props.levels - The last ones, from `0` to `1`.
 * @returns {React.JSX.Element}
 */
const LiveWaveform = ( { className , levels } ) =>
{
    const [ ref , count ] = useBarCount() ;

    const still = usePrefersReducedMotion() ;

    const last  = levels.slice( -count ) ;
    const empty = Array.from( { length : count - last.length } , () => 0 ) ;

    return (
        <div aria-hidden="true" className={ cn( 'flex items-center' , className ) } ref={ ref }>
            { still ? (
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-current/20">
                    <div className="h-full bg-current" style={ { width : `${ Math.round( ( levels.at( -1 ) ?? 0 ) * 100 ) }%` } } />
                </div>
            ) : (
                <WaveBars levels={ [ ...empty , ...last ] } />
            ) }
        </div>
    ) ;
} ;

LiveWaveform.displayName = 'LiveWaveform' ;

export default LiveWaveform ;
