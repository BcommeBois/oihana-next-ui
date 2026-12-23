/**
 * The files Windows writes in a folder for itself.
 * @type {ReadonlyArray<string>}
 */
const WINDOWS_FILES = Object.freeze( [ 'desktop.ini' , 'thumbs.db' ] ) ;

/**
 * Whether a system would not show this file, or one of the folders it is in :
 * `.DS_Store`, `Thumbs.db`, anything in `.git`. Who gives a folder does not know
 * they are there.
 *
 * @module helpers/files/isHiddenPath
 *
 * @param {string} path
 * @returns {boolean}
 *
 * @example
 * ```js
 * isHiddenPath( 'Harbour/.DS_Store' ) ; // true
 * isHiddenPath( 'Harbour/boat.jpg' ) ;  // false
 * ```
 */
const isHiddenPath = path => path.split( '/' ).some( name => name.startsWith( '.' ) || WINDOWS_FILES.includes( name.toLowerCase() ) ) ;

export default isHiddenPath ;
