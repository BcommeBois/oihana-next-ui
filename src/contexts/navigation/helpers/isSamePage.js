/**
 * Whether a link leads to the page already shown : its path, whatever its query
 * and its anchor.
 *
 * @module contexts/navigation/helpers/isSamePage
 *
 * @param {string} [path]
 * @param {string} [pathname]
 * @returns {boolean}
 *
 * @example
 * ```js
 * isSamePage( '/photo?tab=webcam' , '/photo' ) ; // true
 * ```
 */
const isSamePage = ( path , pathname ) => typeof path === 'string' && path.split( /[?#]/ )[ 0 ] === pathname ;

export default isSamePage ;
