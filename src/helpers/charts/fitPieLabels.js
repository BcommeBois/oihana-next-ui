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

const ELLIPSIS = '…' ;

const RADIANS = Math.PI / 180 ;

/** The longest start of `text` that holds in `room`, or nothing. */
const shorten = ( text , room , measure ) =>
{
    if ( measure( text ) <= room )
    {
        return text ;
    }

    const letters = Array.from( text ) ;

    while ( letters.length > 1 )
    {
        letters.pop() ;

        const short = letters.join( '' ).trimEnd() + ELLIPSIS ;

        if ( measure( short ) <= room )
        {
            return short ;
        }
    }

    return '' ;
} ;

/**
 * @param {Object} options
 * @param {number} options.diagonal - Length of the first part of a leader line, which leaves the circle.
 * @param {number} options.flat - From the end of that part to the text.
 * @param {number} [options.gap=4] - Kept between a text and the edge.
 * @param {number} [options.grow=0] - How much an arc grows under the pointer.
 * @param {number} options.height - Height of the box.
 * @param {Array<{ id : * , text : string , value : number }>} options.items - The arcs, in order.
 * @param {{ bottom : number , left : number , right : number , top : number }} options.margin - The margin to start from.
 * @param {( text : string ) => number} options.measure - The width of a text.
 * @param {number} [options.padAngle=0] - Between two arcs, in degrees.
 * @param {number} [options.skipAngle=0] - Under this angle, in degrees, an arc has no label.
 * @param {number} [options.startAngle=0] - Where the first arc starts, in degrees.
 * @param {number} options.width - Width of the box.
 *
 * @returns {{ side : number , texts : Map<* , string> }} The margin on each side, and the text of each arc.
 *
 * @example
 * ```js
 * const { side , texts } = fitPieLabels( { diagonal : 10 , flat : 18 , height : 400 , items , margin , measure , width : 340 } ) ;
 * ```
 */
const fitPieLabels = ( { diagonal , flat , gap = 4 , grow = 0 , height , items , margin , measure , padAngle = 0 , skipAngle = 0 , startAngle = 0 , width } ) =>
{
    const total = items.reduce( ( sum , { value } ) => sum + Math.max( value , 0 ) , 0 ) ;
    const pad   = Math.min( 360 / items.length , padAngle ) ;
    const unit  = total ? ( 360 - items.length * pad ) / total : 0 ;

    let angle = startAngle ;

    const labels = [] ;

    for ( const { id , text , value } of items )
    {
        const arc = Math.max( value , 0 ) * unit + pad ;

        if ( arc >= skipAngle )
        {
            labels.push( { id , sideways : Math.abs( Math.sin( ( angle + arc / 2 ) * RADIANS ) ) , text } ) ;
        }

        angle += arc ;
    }

    const half  = width / 2 ;
    const tall  = ( height - margin.top - margin.bottom ) / 2 ;
    const least = Math.max( MIN_SHARE * Math.min( half - margin.left , half - margin.right , tall ) , MIN_BOX_SHARE * Math.min( half , tall ) , 0 ) ;
    const reach = diagonal + grow ;

    let radius = tall ;

    for ( const { sideways , text } of labels )
    {
        if ( sideways > 0 )
        {
            radius = Math.min( radius , ( half - flat - gap - measure( text ) ) / sideways - reach ) ;
        }
    }

    radius = Math.min( Math.max( radius , least ) , half - gap - grow ) ;

    const texts = new Map() ;

    for ( const { id , sideways , text } of labels )
    {
        // Half a pixel, for the roundings.
        texts.set( id , shorten( text , half - flat - gap - ( radius + reach ) * sideways + 0.5 , measure ) ) ;
    }

    return { side : half - radius , texts } ;
} ;

export default fitPieLabels ;
