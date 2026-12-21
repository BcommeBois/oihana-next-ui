/**
 * The height an item takes when none is known : a square.
 * @type {number}
 */
const SQUARE = 1 ;

/**
 * Shares items among columns, each one going to the column that is the
 * shortest so far — the first of them when several are.
 *
 * Only the proportions count : give every height in the same unit. For images
 * of one column's width, that is `height / width`, known before any of them is
 * read — nothing is measured.
 *
 * An item is placed from those before it alone : items added at the end leave
 * the others where they are.
 *
 * @module helpers/grids/distributeByHeight
 *
 * @param {Array<number>} [heights] - The height of each item ; `0` takes no room, and one that is unknown or negative counts as `1`, a square.
 * @param {number} [columns=1] - How many columns.
 * @returns {Array<Array<number>>} The indexes of the items of each column, in order.
 *
 * @example
 * ```js
 * distributeByHeight( [ 3 , 1 , 1 , 1 ] , 2 ) ; // [ [ 0 ] , [ 1 , 2 , 3 ] ]
 * ```
 */
const distributeByHeight = ( heights = [] , columns = 1 ) =>
{
    const count   = Math.max( 1 , Math.floor( columns ) || 1 ) ;
    const indexes = Array.from( { length : count } , () => [] ) ;
    const totals  = new Array( count ).fill( 0 ) ;

    heights.forEach( ( height , index ) =>
    {
        const shortest = totals.indexOf( Math.min( ...totals ) ) ;

        indexes[ shortest ].push( index ) ;

        totals[ shortest ] += Number.isFinite( height ) && height >= 0 ? height : SQUARE ;
    } ) ;

    return indexes ;
} ;

export default distributeByHeight ;
