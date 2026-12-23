/**
 * What tells a file from the others of a list : its `id`, else its address,
 * else its place.
 *
 * @module helpers/media/fileKey
 *
 * @param {import('../../components/media/MediaViewer').MediaViewerItem} item
 * @param {number} rank - Its place in the list.
 * @returns {string}
 *
 * @example
 * ```js
 * fileKey( { id : 12 , src : '/a.jpg' } , 0 ) ; // '12'
 * fileKey( { src : '/a.jpg' } , 0 ) ;           // '/a.jpg'
 * ```
 */
const fileKey = ( item , rank ) =>
{
    const { id , src , url } = item ?? {} ;

    const address = Array.isArray( src ) ? src[ 0 ]?.src : src ;

    return String( id ?? address ?? url ?? rank ) ;
} ;

export default fileKey ;
