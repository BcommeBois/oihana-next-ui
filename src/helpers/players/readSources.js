/**
 * The files of a player, given as one address or as the same media in several
 * formats.
 *
 * @module helpers/players/readSources
 *
 * @param {string|Array<{ src : string , type : string }>} src
 * @returns {{ address : string , sources : ?Array<{ src : string , type : string }> }} `address` changes with the files. A tag does not read its `<source>` again when they change : it is the `key` of a new one.
 *
 * @example
 * ```js
 * readSources( '/a.mp3' ) ; // { address : '/a.mp3' , sources : null }
 * ```
 */
const readSources = src => Array.isArray( src )
    ? { address : src.map( source => source.src ).join( ' ' ) , sources : src }
    : { address : src , sources : null } ;

export default readSources ;
