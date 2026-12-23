'use client' ;

import { useMemo } from 'react' ;

import { useMeasure } from 'react-use' ;

import cn from '../../../themes/helpers/cn' ;

import resamplePeaks from '../../../helpers/audio/resamplePeaks' ;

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
    const [ ref , { width } ] = useMeasure() ;

    const count = width > 0 ? Math.max( 1 , Math.floor( width / BAR_STEP ) ) : BARS ;

    const path = useMemo( () => drawBars( resamplePeaks( peaks , count ) ) , [ count , peaks ] ) ;

    // Stretched to the box, the lines keep their thickness.
    const bars = (
        <svg aria-hidden="true" className={ SVG_CLASS } preserveAspectRatio="none" viewBox={ `0 0 ${ count } ${ HEIGHT }` }>
            <path d={ path } vectorEffect="non-scaling-stroke" />
        </svg>
    ) ;

    const rest = ( 1 - Math.min( 1 , Math.max( 0 , progress ) ) ) * 100 ;

    return (
        <div aria-hidden="true" className={ cn( 'relative' , className ) } ref={ ref }>
            <div className="size-full opacity-35">{ bars }</div>
            <div className={ cn( 'absolute inset-0' , playedClassName ) } style={ { clipPath : `inset(0 ${ rest.toFixed( 2 ) }% 0 0)` } }>{ bars }</div>
        </div>
    ) ;
} ;

export default MediaWaveform ;
