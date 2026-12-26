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

/**
 * The CSS mask of a strip that scrolls sideways : it fades where more of it is
 * hidden, and on that side only.
 *
 * `scrollLeft` is the one of the browser : in a page read from right to left, it
 * starts at 0 on the right and goes down.
 *
 * @module helpers/gestures/scrollFadeMask
 *
 * @param {Object}  strip
 * @param {number}  strip.clientWidth
 * @param {boolean} [strip.rtl=false] - The strip is read from right to left.
 * @param {number}  strip.scrollLeft
 * @param {number}  strip.scrollWidth
 * @param {number}  [fade] - How much fades, in pixels.
 * @returns {string} A `mask-image`, empty when nothing is hidden.
 *
 * @example
 * ```js
 * scrollFadeMask( { clientWidth : 200 , scrollLeft : 0 , scrollWidth : 500 } ) ;
 * // → 'linear-gradient(to right,black 0,black calc(100% - 20px),transparent)'
 * ```
 */
const scrollFadeMask = ( { clientWidth , rtl = false , scrollLeft , scrollWidth } , fade = FADE ) =>
{
    const hidden = scrollWidth - clientWidth ;
    const left   = rtl ? hidden + scrollLeft : scrollLeft ;
    const right  = hidden - left ;

    const fadesLeft  = hidden > TOLERANCE && left  > TOLERANCE ;
    const fadesRight = hidden > TOLERANCE && right > TOLERANCE ;

    if ( !fadesLeft && !fadesRight )
    {
        return '' ;
    }

    const start = fadesLeft  ? `transparent,black ${ fade }px`              : 'black 0' ;
    const end   = fadesRight ? `black calc(100% - ${ fade }px),transparent` : 'black 100%' ;

    return `linear-gradient(to right,${ start },${ end })` ;
} ;

export default scrollFadeMask ;
