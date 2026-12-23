/**
 * The height of the drawing, in its own unit : a bar is a part of it.
 * @type {number}
 */
const HEIGHT = 100 ;

/**
 * The height of the highest bar : the round ends need the rest.
 * @type {number}
 */
const HIGHEST = 88 ;

/**
 * The height of a silence : a dot, thanks to the round ends.
 * @type {number}
 */
const LOWEST = 1 ;

const SVG_CLASS = 'block size-full fill-none stroke-current stroke-3 [stroke-linecap:round]' ;

/**
 * The bars, one line each, in one path.
 *
 * @param {number[]} levels
 * @returns {string}
 */
const drawBars = levels => levels.map( ( level , rank ) =>
{
    const height = Math.max( LOWEST , level * HIGHEST ) ;

    return `M${ rank + 0.5 } ${ ( ( HEIGHT - height ) / 2 ).toFixed( 1 ) }v${ height.toFixed( 1 ) }` ;
} ).join( '' ) ;

/**
 * The bars of a waveform, in the colour of the text, in the box they are given.
 *
 * @module components/players/controls/WaveBars
 *
 * @param {Object} props
 * @param {number[]} props.levels - From `0` to `1`, one for each bar.
 * @returns {React.JSX.Element}
 */
const WaveBars = ( { levels } ) => (
    // Stretched to the box, the lines keep their thickness.
    <svg aria-hidden="true" className={ SVG_CLASS } preserveAspectRatio="none" viewBox={ `0 0 ${ levels.length } ${ HEIGHT }` }>
        <path d={ drawBars( levels ) } vectorEffect="non-scaling-stroke" />
    </svg>
) ;

WaveBars.displayName = 'WaveBars' ;

export default WaveBars ;
