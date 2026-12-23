import { useMeasure } from 'react-use' ;

/**
 * The width a bar takes with the space after it, in pixels.
 * @type {number}
 */
const BAR_STEP = 5 ;

/**
 * How many bars are drawn before the width is known, on the server too.
 * @type {number}
 */
const BARS = 48 ;

/**
 * How many bars of a waveform there is room for in a box.
 *
 * @module components/players/hooks/useBarCount
 *
 * @returns {[ React.Ref , number ]} The ref of the box, and the number.
 */
const useBarCount = () =>
{
    const [ ref , { width } ] = useMeasure() ;

    return [ ref , width > 0 ? Math.max( 1 , Math.floor( width / BAR_STEP ) ) : BARS ] ;
} ;

export default useBarCount ;
