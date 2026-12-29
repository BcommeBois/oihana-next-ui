/**
 * Finds the room the labels around a pie need on the sides, each one where it stands : a label at the
 * top needs none, a label at three o'clock needs all of its width.
 *
 * The circle gives way first, but keeps `MIN_SHARE` of its size, and `MIN_BOX_SHARE` of the box. The
 * labels still too long are then shortened.
 *
 * @module helpers/charts/fitPieLabels
 */

/** The part of its size, with the margin it starts from, that the circle keeps. */
export const MIN_SHARE = 0.7 ;

/** The part of the box it keeps, for a box so narrow that its margins leave nothing. */
export const MIN_BOX_SHARE = 0.4 ;

/** Under this share of the way to the side, a smaller circle gives a label next to nothing. */
const SIDE = 0.5 ;

/** The letters a name keeps at least, for its value to be written after it. */
const MIN_LETTERS = 3 ;

const ELLIPSIS = '…' ;

/** The start of a text, without a number cut in the middle nor a bracket left open. */
const cut = ( letters , count ) =>
{
    const start = letters.slice( 0 , count ).join( '' ) ;
    const rest  = letters.slice( count ).join( '' ) ;

    const whole = /\d$/.test( start ) && /^[\d.,\s]*\d/.test( rest ) ? start.replace( /[\d.,\s]*\d$/ , '' ) : start ;

    return whole.replace( /[\s([{,.:;–-]+$/ , '' ) ;
} ;

/** The longest start of `text` that holds in `room` with `tail` after it, or nothing. */
const shorten = ( text , tail , room , measure , least = 1 ) =>
{
    if ( measure( text + tail ) <= room )
    {
        return text + tail ;
    }

    const letters = Array.from( text ) ;

    for ( let count = letters.length - 1 ; count >= least ; count-- )
    {
        const start = cut( letters , count ) ;
        const short = start + ELLIPSIS + tail ;

        if ( start.length >= least && measure( short ) <= room )
        {
            return short ;
        }
    }

    return '' ;
} ;

/**
 * @typedef {Object} PieLabel
 * @property {number} angle - The middle of its arc, in radians, from the top.
 * @property {*} key - What finds its text again in the result.
 * @property {string} [tail] - Written after the text, and never cut : it is whole, or not there.
 * @property {string} text
 */

/**
 * @param {Object} options
 * @param {number} options.diagonal - Length of the first part of a leader line, which leaves the circle.
 * @param {number} options.flat - From the end of that part to the text.
 * @param {number} [options.gap=4] - Kept between a text and the edge.
 * @param {number} [options.grow=0] - How much an arc grows under the pointer.
 * @param {number} options.height - Height of the box.
 * @param {PieLabel[]} options.labels
 * @param {{ bottom : number , left : number , right : number , top : number }} options.margin - The margin to start from.
 * @param {( text : string ) => number} options.measure - The width of a text.
 * @param {number} options.width - Width of the box.
 *
 * @returns {{ side : number , texts : Map<* , string> }} The margin on each side, and the text of each label.
 *
 * @example
 * ```js
 * const labels = [ { angle : Math.PI / 2 , key : 'north' , tail : ' (30)' , text : 'North' } ] ;
 *
 * const { side , texts } = fitPieLabels( { diagonal : 10 , flat : 18 , height : 400 , labels , margin , measure , width : 340 } ) ;
 * ```
 */
const fitPieLabels = ( { diagonal , flat , gap = 4 , grow = 0 , height , labels , margin , measure , width } ) =>
{
    const half  = width / 2 ;
    const tall  = ( height - margin.top - margin.bottom ) / 2 ;
    const least = Math.max( MIN_SHARE * Math.min( half - margin.left , half - margin.right , tall ) , MIN_BOX_SHARE * Math.min( half , tall ) , 0 ) ;
    const reach = diagonal + grow ;

    const placed = labels.map( ( { angle , key , tail = '' , text } ) => ( { key , sideways : Math.abs( Math.sin( angle ) ) , tail , text } ) ) ;

    let radius = tall ;

    for ( const { sideways , tail , text } of placed )
    {
        const room = half - flat - gap - measure( text + tail ) ;

        // A label near the top or the bottom that no circle would let in is only shortened.
        if ( sideways >= SIDE || room >= ( least + reach ) * sideways )
        {
            radius = Math.min( radius , sideways ? room / sideways - reach : tall ) ;
        }
    }

    radius = Math.min( Math.max( radius , least ) , half - gap - grow ) ;

    const texts = new Map() ;

    for ( const { key , sideways , tail , text } of placed )
    {
        // Half a pixel, for the roundings.
        const room = half - flat - gap - ( radius + reach ) * sideways + 0.5 ;

        texts.set( key , ( tail && shorten( text , tail , room , measure , MIN_LETTERS ) ) || shorten( text , '' , room , measure ) ) ;
    }

    return { side : half - radius , texts } ;
} ;

export default fitPieLabels ;
