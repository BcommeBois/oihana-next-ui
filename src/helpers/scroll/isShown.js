/**
 * Says whether an element is drawn in the page. What a closed `<details>` holds is not,
 * though some browsers still give it a place.
 *
 * @module helpers/scroll/isShown
 *
 * @param {?Element} element
 * @returns {boolean}
 *
 * @example
 * ```js
 * isShown( document.getElementById( 'usage' ) ) ;
 * ```
 */
const isShown = element => element?.getClientRects().length > 0 && element.checkVisibility?.() !== false ;

export default isShown ;
