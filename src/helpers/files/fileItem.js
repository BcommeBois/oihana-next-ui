import { MEDIA_KINDS } from './mediaKind' ;

/**
 * A file of the device, as `MediaViewer` takes them : it is seen without being sent.
 *
 * @module helpers/files/fileItem
 *
 * @param {Blob} file
 * @param {Object} options
 * @param {string|number} [options.id]
 * @param {Object} [options.info] - What {@link module:helpers/media/readMediaInfo} said of it.
 * @param {string} [options.poster] - The address of `info.poster`.
 * @param {string} options.src - Its address, from `URL.createObjectURL`. Whoever makes it releases it.
 * @returns {import('../../components/media/MediaViewer').MediaViewerItem}
 *
 * @example
 * ```js
 * const item = fileItem( file , { src : URL.createObjectURL( file ) } ) ;
 * ```
 */
const fileItem = ( file , { id , info , poster , src } ) => (
{
    duration : info?.duration ,
    fileName : file.name ,
    height   : info?.height ,
    id ,
    // A file this browser cannot play has its card, not a player that fails.
    kind     : info?.playable === false ? MEDIA_KINDS.FILE : info?.kind ,
    pages    : info?.pages ,
    peaks    : info?.peaks ,
    poster ,
    size     : file.size ,
    source   : file ,
    src ,
    title    : file.name ,
    type     : file.type || undefined ,
    width    : info?.width ,
} ) ;

export default fileItem ;
