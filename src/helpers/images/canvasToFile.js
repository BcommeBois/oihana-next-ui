const JPEG = 'image/jpeg' ;

/**
 * What a canvas shows, as a JPEG file ready to be sent.
 *
 * @module helpers/images/canvasToFile
 *
 * @param {HTMLCanvasElement} canvas
 * @param {string} name - The name of the file it comes from : its extension becomes `.jpg`.
 * @param {number} [quality=0.85] - From `0` to `1`.
 * @returns {Promise<File>} Rejected when the canvas gives nothing, or holds an image of another site.
 *
 * @example
 * ```js
 * const file = await canvasToFile( canvas , 'harbour.mp4' ) ; // harbour.jpg
 * ```
 */
const canvasToFile = async ( canvas , name , quality = 0.85 ) =>
{
    const blob = await new Promise( resolve => canvas.toBlob( resolve , JPEG , quality ) ) ;

    if ( !blob )
    {
        throw new Error( 'The canvas gave no image.' ) ;
    }

    return new File( [ blob ] , `${ name.replace( /\.[^.]*$/ , '' ) || 'image' }.jpg` , { type : JPEG } ) ;
} ;

export default canvasToFile ;
