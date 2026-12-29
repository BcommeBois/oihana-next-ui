/**
 * Finds the room the labels around a pie need on the sides, each one where it stands : a label at the
 * top needs none, a label at three o'clock needs all of its width.
 *
 * The circle gives way first, but keeps `MIN_SHARE` of its size, and `MIN_BOX_SHARE` of the box. The
 * labels still too long are then shortened.
 *
 * A part of a circle is placed as nivo does it, the largest that holds in the box, and a margin that is
 * given is kept : there, the texts alone give way.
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

/** What a pie of radius 1 takes, from its center : a part of a circle takes less. `fit` is the one of nivo. */
const frameOf = ( { endAngle = 360 , fit = true , startAngle = 0 } = {} ) =>
{
    if ( !fit )
    {
        return { high : 2 , left : -1 , wide : 2 } ;
    }

    const from = Math.min( startAngle , endAngle ) ;
    const to   = Math.max( startAngle , endAngle ) ;

    const angles = [ from , to ] ;

    for ( let angle = Math.ceil( from / 90 ) * 90 ; angle <= to ; angle += 90 )
    {
        angles.push( angle ) ;
    }

    const xs = [ 0 , ...angles.map( angle => Math.sin( angle * Math.PI / 180 ) ) ] ;
    const ys = [ 0 , ...angles.map( angle => Math.cos( angle * Math.PI / 180 ) ) ] ;

    const left = Math.min( ...xs ) ;

    return { high : Math.max( ...ys ) - Math.min( ...ys ) , left , wide : Math.max( ...xs ) - left } ;
} ;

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
 * @param {boolean} [options.keep=false] - Keeps the margin as it is, and only shortens the texts.
 * @param {PieLabel[]} options.labels
 * @param {{ bottom : number , left : number , right : number , top : number }} options.margin - The margin to start from.
 * @param {( text : string ) => number} options.measure - The width of a text.
 * @param {{ endAngle : number , fit : boolean , startAngle : number }} [options.part] - The part of the circle that is drawn, for one that is not whole.
 * @param {number} options.width - Width of the box.
 *
 * @returns {{ left : number , right : number , texts : Map<* , string> }} The margins, and the text of each label.
 *
 * @example
 * ```js
 * const labels = [ { angle : Math.PI / 2 , key : 'north' , tail : ' (30)' , text : 'North' } ] ;
 *
 * const { left , right , texts } = fitPieLabels( { diagonal : 10 , flat : 18 , height : 400 , labels , margin , measure , width : 340 } ) ;
 * ```
 */
const fitPieLabels = ( { diagonal , flat , gap = 4 , grow = 0 , height , keep = false , labels , margin , measure , part , width } ) =>
{
    const reach = diagonal + grow ;
    const tall  = Math.max( height - margin.top - margin.bottom , 0 ) ;

    const { high , left : start , wide } = frameOf( part ) ;

    const radiusOf = ( left , right ) => Math.max( Math.min( ( width - left - right ) / wide , tall / high ) , 0 ) ;

    // The pie is in the middle of what its margins leave, but the center of its circle may not be.
    const middle = keep ? ( margin.left + width - margin.right ) / 2 : width / 2 ;
    const shift  = start + wide / 2 ;

    // A bigger circle takes `cost` pixels from a label for each one of its radius.
    const placed = labels.map( ( { angle , key , tail = '' , text } ) =>
    {
        const sine     = Math.sin( angle ) ;
        const sideways = Math.abs( sine ) ;

        return {
            cost : sideways + ( sine < 0 ? shift : -shift ) ,
            key ,
            sideways ,
            room : ( sine < 0 ? middle : width - middle ) - flat - gap - reach * sideways ,
            tail ,
            text ,
        } ;
    } ) ;

    const own = radiusOf( margin.left , margin.right ) ;

    let radius = own ;

    if ( !keep )
    {
        const least = Math.max( MIN_SHARE * own , MIN_BOX_SHARE * radiusOf( 0 , 0 ) ) ;

        const most  = radiusOf( gap + grow , gap + grow ) ;

        radius = most ;

        for ( const { cost , room , sideways , tail , text } of placed )
        {
            const free = room - measure( text + tail ) ;

            // A label near the top or the bottom that no circle would let in is only shortened.
            if ( cost > 0 && ( sideways >= SIDE || free >= least * cost ) )
            {
                radius = Math.min( radius , free / cost ) ;
            }
        }

        radius = Math.min( Math.max( radius , least ) , most ) ;
    }

    const texts = new Map() ;

    for ( const { cost , key , room , tail , text } of placed )
    {
        // Half a pixel, for the roundings.
        const free = room - radius * cost + 0.5 ;

        texts.set( key , ( tail && shorten( text , tail , free , measure , MIN_LETTERS ) ) || shorten( text , '' , free , measure ) ) ;
    }

    const side = ( width - wide * radius ) / 2 ;

    return keep ? { left : margin.left , right : margin.right , texts } : { left : side , right : side , texts } ;
} ;

export default fitPieLabels ;
