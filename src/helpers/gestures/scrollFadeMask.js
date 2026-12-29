/**
 * How much of a strip fades, in pixels.
 * @type {number}
 */
export const FADE = 20 ;

/**
 * What a strip may hide without a fade, in pixels : browsers round.
 * @type {number}
 */
const TOLERANCE = 1 ;

/** A strip that scrolls sideways. */
export const X = 'x' ;

/** A list that scrolls up and down. */
export const Y = 'y' ;

/**
 * The CSS mask of a strip that scrolls sideways, or of a list that scrolls up and
 * down : it fades where more of it is hidden, and on that side only.
 *
 * `scrollLeft` is the one of the browser : in a page read from right to left, it
 * starts at 0 on the right and goes down.
 *
 * @module helpers/gestures/scrollFadeMask
 *
 * @param {Object}    strip
 * @param {'x'|'y'}   [strip.axis='x']
 * @param {number}    [strip.clientHeight] - With `y`, as are `scrollHeight` and `scrollTop`.
 * @param {number}    [strip.clientWidth]  - With `x`, as are `scrollLeft` and `scrollWidth`.
 * @param {boolean}   [strip.rtl=false]    - The strip is read from right to left.
 * @param {number}    [strip.scrollHeight]
 * @param {number}    [strip.scrollLeft]
 * @param {number}    [strip.scrollTop]
 * @param {number}    [strip.scrollWidth]
 * @param {number}    [strip.tolerance=1]  - What it may hide without a fade, in pixels.
 * @param {number}  [fade] - How much fades, in pixels.
 * @returns {string} A `mask-image`, empty when nothing is hidden.
 *
 * @example
 * ```js
 * scrollFadeMask( { clientWidth : 200 , scrollLeft : 0 , scrollWidth : 500 } ) ;
 * // → 'linear-gradient(to right,black 0,black calc(100% - 20px),transparent)'
 * ```
 */
const scrollFadeMask = ( { axis = X , clientHeight , clientWidth , rtl = false , scrollHeight , scrollLeft , scrollTop , scrollWidth , tolerance = TOLERANCE } , fade = FADE ) =>
{
    const down = axis === Y ;

    const hidden = down ? scrollHeight - clientHeight : scrollWidth - clientWidth ;
    const before = down ? scrollTop : ( rtl ? hidden + scrollLeft : scrollLeft ) ;
    const after  = hidden - before ;

    const fadesBefore = hidden > tolerance && before > tolerance ;
    const fadesAfter  = hidden > tolerance && after  > tolerance ;

    if ( !fadesBefore && !fadesAfter )
    {
        return '' ;
    }

    const start = fadesBefore ? `transparent,black ${ fade }px`              : 'black 0' ;
    const end   = fadesAfter  ? `black calc(100% - ${ fade }px),transparent` : 'black 100%' ;

    return `linear-gradient(to ${ down ? 'bottom' : 'right' },${ start },${ end })` ;
} ;

export default scrollFadeMask ;
