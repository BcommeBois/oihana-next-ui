/**
 * Where the name of each marker goes, so that two of them never overlap.
 *
 * A name goes to the right of its marker, or to the left when something is
 * already there. With no room on either side it is not shown : a name written
 * over another one makes two that cannot be read. The first names given are the
 * first served.
 *
 * What is « already there » is every marker, and the names placed before. The
 * edge of the frame counts less : a name goes to the side that keeps it whole,
 * and is cut by the frame when neither does.
 *
 * @module helpers/geo/placeLabels
 *
 * @typedef {{ bottom : number , left : number , right : number , top : number }} Box In pixels, as `getBoundingClientRect` gives it.
 *
 * @param {Object} options
 * @param {Box} [options.frame] - What is seen of the map.
 * @param {number} [options.gap=0] - The pixels between a marker and its name.
 * @param {Array<{ height : number , pin : Box , width : number }>} options.labels - The names, the most important first. `pin` is one of `pins`.
 * @param {Box[]} options.pins - Every marker of the map, with a name or not.
 * @returns {Array<'left'|'right'|null>} A side for each name, `null` when it is not shown.
 *
 * @example
 * ```js
 * const pin = { bottom : 20 , left : 0 , right : 20 , top : 0 } ;
 *
 * placeLabels( { labels : [ { height : 16 , pin , width : 60 } ] , pins : [ pin ] } ) ;
 * // → [ 'right' ]
 * ```
 */
const SIDES = [ 'right' , 'left' ] ;

const overlaps = ( a , b ) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom ;

const placeLabels = ( { frame , gap = 0 , labels , pins } ) =>
{
    const placed = [] ;

    return labels.map( ( { height , pin , width } ) =>
    {
        const top = ( pin.top + pin.bottom - height ) / 2 ;

        const free = SIDES.flatMap( side =>
        {
            const left = side === 'right' ? pin.right + gap : pin.left - gap - width ;

            const box = { bottom : top + height , left , right : left + width , side , top } ;

            const taken = pins.some( other => other !== pin && overlaps( box , other ) ) || placed.some( other => overlaps( box , other ) ) ;

            return taken ? [] : [ box ] ;
        } ) ;

        const box = free.find( ( { left , right } ) => !frame || ( left >= frame.left && right <= frame.right ) ) ?? free[ 0 ] ;

        if ( !box )
        {
            return null ;
        }

        placed.push( box ) ;

        return box.side ;
    } ) ;
} ;

export default placeLabels ;
