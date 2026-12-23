const EXTENSIONS =
{
    'image/jpeg' : 'jpg' ,
    'image/png'  : 'png' ,
    'image/webp' : 'webp' ,
} ;

/**
 * An encoded image as a file ready to be sent : the name it had, with the extension of
 * what it is now.
 *
 * @module helpers/images/imageFile
 *
 * @param {Blob} blob
 * @param {string} [name='photo']
 * @returns {File}
 *
 * @example
 * ```js
 * imageFile( blob , 'harbour.heic' ) ; // harbour.jpg
 * ```
 */
const imageFile = ( blob , name = 'photo' ) =>
    new File( [ blob ] , `${ name.replace( /\.[^.]*$/ , '' ) || 'photo' }.${ EXTENSIONS[ blob.type ] ?? 'jpg' }` , { type : blob.type } ) ;

export default imageFile ;
