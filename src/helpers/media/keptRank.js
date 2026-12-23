/**
 * Where a file is, once the list has changed : its new place, or the first one
 * when it is gone. A file given twice keeps the place it had.
 *
 * @module helpers/media/keptRank
 *
 * @param {string[]} keys - The key of each file, by {@link module:helpers/media/fileKey}.
 * @param {{ key : (string|undefined) , rank : number }} shown - The file that was shown ; without a `key`, only its place counts.
 * @returns {number} `0` for an empty list.
 *
 * @example
 * ```js
 * keptRank( [ 'a' , 'b' ] , { key : 'b' , rank : 4 } ) ; // 1
 * keptRank( [ 'c' , 'd' ] , { key : 'b' , rank : 1 } ) ; // 0
 * ```
 */
const keptRank = ( keys , { key , rank } ) =>
{
    if ( key === undefined )
    {
        return Math.max( 0 , Math.min( keys.length - 1 , rank ) ) ;
    }

    return keys[ rank ] === key ? rank : Math.max( 0 , keys.indexOf( key ) ) ;
} ;

export default keptRank ;
