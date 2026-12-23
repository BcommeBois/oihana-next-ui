import mediaKind , { MEDIA_KINDS } from './mediaKind' ;

/**
 * The files of a list that have a viewer, by their place in it.
 *
 * @module helpers/files/viewableRanks
 *
 * @param {Object[]} items - Files, as {@link module:helpers/files/mediaKind} reads them.
 * @returns {number[]}
 *
 * @example
 * ```js
 * viewableRanks( [ { src : '/a.jpg' } , { src : '/b.zip' } , { src : '/c.pdf' } ] ) ; // [ 0 , 2 ]
 * ```
 */
const viewableRanks = items => items.flatMap( ( item , rank ) => ( mediaKind( item ) === MEDIA_KINDS.FILE ? [] : [ rank ] ) ) ;

export default viewableRanks ;
