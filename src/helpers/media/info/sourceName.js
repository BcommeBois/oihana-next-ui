/**
 * The file name of a media : its own, or the end of its address.
 *
 * @module helpers/media/info/sourceName
 *
 * @param {Blob|string} source
 * @returns {string}
 *
 * @example
 * ```js
 * sourceName( '/medias/harbour.mp4?v=2' ) ; // 'harbour.mp4'
 * ```
 */
const sourceName = source => ( typeof source === 'string' ? source.split( /[?#]/ )[ 0 ].split( '/' ).pop() : source.name ) || 'media' ;

export default sourceName ;
