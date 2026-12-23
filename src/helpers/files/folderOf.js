/**
 * The folder of a file, out of its path.
 *
 * @module helpers/files/folderOf
 *
 * @param {?string} path
 * @returns {string} Empty when there is none.
 *
 * @example
 * ```js
 * folderOf( 'Harbour/2026/boat.jpg' ) ; // 'Harbour/2026'
 * ```
 */
const folderOf = path => ( path ?? '' ).split( '/' ).slice( 0 , -1 ).join( '/' ) ;

export default folderOf ;
