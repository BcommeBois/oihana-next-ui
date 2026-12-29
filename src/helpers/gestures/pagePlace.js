/**
 * How far a place may be from the one that is asked, in pixels : browsers round.
 * @type {number}
 */
const TOLERANCE = 1 ;

/**
 * Where a row of items that scrolls goes for its next page, or for the one before : an
 * item that was cut, or not there, comes whole, and none is skipped.
 *
 * Every measure is from the start of the row, on the right in a page read from right to left.
 *
 * @module helpers/gestures/pagePlace
 *
 * @param {Object}  row
 * @param {boolean} [row.back=false] - The page before.
 * @param {Array<{ size : number , start : number }>} row.items - The items, in their order.
 * @param {number}  [row.pad=0] - What fades on each side : an item is whole once clear of it.
 * @param {number}  row.place - What is scrolled already.
 * @param {number}  row.width - What is seen of the row.
 * @returns {number} The new place. It may be out of the row : the browser stops at its ends.
 *
 * @example
 * ```js
 * const items = [ 0 , 100 , 200 , 300 , 400 ].map( start => ( { size : 90 , start } ) ) ;
 *
 * pagePlace( { items , place : 0 , width : 250 } ) ; // 200, the third one was cut
 * pagePlace( { back : true , items , place : 200 , width : 250 } ) ; // 0
 * ```
 */
const pagePlace = ( { back = false , items , pad = 0 , place , width } ) =>
{
    const room = width - 2 * pad ;

    if ( back )
    {
        const before = items.filter( ( { start } ) => start - pad < place - TOLERANCE ) ;
        const last   = before.at( -1 ) ;

        if ( !last )
        {
            return 0 ;
        }

        // An item wider than the row comes alone.
        const first = before.find( ( { start } ) => last.start + last.size - start <= room + TOLERANCE ) ?? last ;

        return Math.max( first.start - pad , 0 ) ;
    }

    const next = items.find( ( { size , start } ) => start - pad > place + TOLERANCE && start + size > place + width - pad + TOLERANCE ) ;

    return next ? next.start - pad : place + room ;
} ;

export default pagePlace ;
