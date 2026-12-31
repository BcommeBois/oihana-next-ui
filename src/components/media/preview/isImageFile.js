/**
 * Some systems give no type to the photo of a phone.
 */
const PHOTO = /\.hei[cf]$/i ;

/**
 * Whether a file of a list is an image, from its type, or its name when it has none.
 *
 * @module components/media/preview/isImageFile
 *
 * @param {?File} file
 * @returns {boolean}
 */
const isImageFile = file => ( file?.type ? file.type.startsWith( 'image/' ) : PHOTO.test( file?.name ?? '' ) ) ;

export default isImageFile ;
