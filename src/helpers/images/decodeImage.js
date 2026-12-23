/**
 * Decodes an image, upright.
 *
 * `imageOrientation : 'from-image'` applies the EXIF orientation to the
 * pixels : a phone often stores its photos unrotated and says how to turn them
 * in the EXIF — which the encoding removes, so the turn must be done first.
 * A browser that rejects the option is asked again without it (it applies the
 * orientation by default) ; one without `createImageBitmap` goes through an
 * `<img>`, which does too.
 *
 * Browser only.
 *
 * @module helpers/images/decodeImage
 *
 * @param {Blob} file
 * @returns {Promise<{ source : CanvasImageSource , width : number , height : number , release : Function }>} Call `release()` once it is drawn. Rejects when the browser cannot read the image.
 *
 * @example
 * ```js
 * const { height , release , source , width } = await decodeImage( file ) ;
 * ```
 */
const decodeImage = async file =>
{
    if ( typeof createImageBitmap === 'function' )
    {
        let bitmap ;

        try
        {
            bitmap = await createImageBitmap( file , { imageOrientation : 'from-image' } ) ;
        }
        catch ( error )
        {
            if ( !( error instanceof TypeError ) )
            {
                throw error ;
            }
            bitmap = await createImageBitmap( file ) ;
        }

        return { height : bitmap.height , release : () => bitmap.close() , source : bitmap , width : bitmap.width } ;
    }

    const url   = URL.createObjectURL( file ) ;
    const image = new Image() ;

    try
    {
        image.src = url ;
        await image.decode() ;
    }
    catch ( error )
    {
        URL.revokeObjectURL( url ) ;
        throw error ;
    }

    return { height : image.naturalHeight , release : () => URL.revokeObjectURL( url ) , source : image , width : image.naturalWidth } ;
} ;

export default decodeImage ;
