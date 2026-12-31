import decodeImage  from './decodeImage' ;
import encodeCanvas from './encodeCanvas' ;
import fitWithin    from './fitWithin' ;
import imageFile    from './imageFile' ;

import roundCrop  from './crop/roundCrop' ;
import turnedSize from './crop/turnedSize' ;

const JPEG = 'image/jpeg' ;
const PNG  = 'image/png' ;
const WEBP = 'image/webp' ;

/**
 * What a canvas may hold on every device, in pixels : past it, an iPhone that is not
 * up to date writes nothing.
 * @type {number}
 */
export const MAX_CANVAS_PIXELS = 4096 * 4096 ;

/**
 * An animated image would lose its animation, a drawing its shapes.
 */
const NOT_PIXELS = Object.freeze( [ 'image/gif' , 'image/svg+xml' ] ) ;

/**
 * Whether an image can be cropped, by its type. An empty one may be : some systems give
 * none for a HEIC photo, and decoding decides.
 *
 * @param {{ type? : string }} [file]
 * @returns {boolean}
 */
export const isCroppable = file => Boolean( file ) && ( !file.type || ( file.type.startsWith( 'image/' ) && !NOT_PIXELS.includes( file.type ) ) ) ;

/**
 * Why an image could not be cropped.
 *
 * `reason` is `type` (not an image, or an animated one or a drawing), `decode` (this
 * browser cannot read it), `encode` (the canvas gave nothing back) or `address` (the
 * image could not be fetched : not there, or its server does not allow this page).
 */
export class ImageCropError extends Error
{
    /**
     * @param {'type'|'decode'|'encode'|'address'} reason
     * @param {Error} [cause]
     */
    constructor( reason , cause )
    {
        super( `Cannot crop the image : ${ reason }` , { cause } ) ;
        this.name   = 'ImageCropError' ;
        this.reason = reason ;
    }
}

/**
 * Turns the canvas so that the image, drawn at `0 , 0`, comes out turned then mirrored.
 */
const orient = ( context , size , rotation , flip ) =>
{
    const turned = turnedSize( size , rotation ) ;

    if ( flip )
    {
        context.translate( turned.width , 0 ) ;
        context.scale( -1 , 1 ) ;
    }

    switch ( rotation )
    {
        case 90  : context.translate( turned.width , 0 ) ;             break ;
        case 180 : context.translate( turned.width , turned.height ) ; break ;
        case 270 : context.translate( 0 , turned.height ) ;            break ;
        default  : break ;
    }

    context.rotate( rotation * Math.PI / 180 ) ;
} ;

/**
 * Crops an image, turned and mirrored if asked, into a new file. The original is not
 * touched.
 *
 * - **The image is turned first, then mirrored, then cropped** : `crop` is in the pixels
 *   of the image as it is seen once turned.
 * - A PNG and a WebP stay what they are, and keep their transparency ; anything else
 *   comes out as a JPEG. A browser that does not write WebP gives a PNG.
 * - Never enlarged, and never more than 16.7 million pixels.
 * - **The metadata goes**, the position included, as with
 *   {@link module:helpers/images/resizeImage}.
 *
 * Browser only : it needs a canvas.
 *
 * @module helpers/images/cropImage
 *
 * @param {File|Blob} file
 * @param {Object} [options]
 * @param {import('./crop/moveCrop').Crop} [options.crop] - The whole image otherwise.
 * @param {boolean} [options.flip=false] - Mirrored, left to right.
 * @param {?number} [options.maxSize] - The largest width and height of the result, in pixels.
 * @param {( context : CanvasRenderingContext2D ) => void} [options.paint] - Draws over the image, in the pixels of the original.
 * @param {number} [options.quality=0.92] - From `0` to `1`, for JPEG and WebP.
 * @param {0|90|180|270} [options.rotation=0] - Clockwise.
 * @param {string} [options.type] - `image/jpeg`, `image/webp` or `image/png`.
 *
 * @returns {Promise<{ file : File , width : number , height : number }>}
 * @throws {ImageCropError}
 *
 * @example
 * ```js
 * const { file } = await cropImage( photo , { crop : { x : 200 , y : 0 , width : 800 , height : 800 } , maxSize : 400 } ) ;
 * ```
 */
const cropImage = async ( file , { crop , flip = false , maxSize , paint , quality = 0.92 , rotation = 0 , type } = {} ) =>
{
    if ( !isCroppable( file ) )
    {
        throw new ImageCropError( 'type' ) ;
    }

    let decoded ;

    try
    {
        decoded = await decodeImage( file ) ;
    }
    catch ( error )
    {
        throw new ImageCropError( 'decode' , error ) ;
    }

    try
    {
        const bounds = turnedSize( decoded , rotation ) ;

        const area = crop ? roundCrop( crop , bounds ) : { ...bounds , x : 0 , y : 0 } ;

        const asked = fitWithin( area.width , area.height , maxSize ) ;

        const excess = Math.sqrt( asked.width * asked.height / MAX_CANVAS_PIXELS ) ;

        const width  = excess > 1 ? Math.floor( asked.width  / excess ) : asked.width ;
        const height = excess > 1 ? Math.floor( asked.height / excess ) : asked.height ;

        const canvas  = document.createElement( 'canvas' ) ;
        canvas.width  = width ;
        canvas.height = height ;

        const wanted = type ?? ( file.type === PNG || file.type === WEBP ? file.type : JPEG ) ;

        const context = canvas.getContext( '2d' ) ;
        context.imageSmoothingEnabled = true ;
        context.imageSmoothingQuality = 'high' ;

        // A JPEG has no transparency : it would come out black.
        if ( wanted === JPEG )
        {
            context.fillStyle = '#fff' ;
            context.fillRect( 0 , 0 , width , height ) ;
        }

        context.scale( width / area.width , height / area.height ) ;
        context.translate( -area.x , -area.y ) ;
        orient( context , decoded , rotation , flip ) ;
        context.drawImage( decoded.source , 0 , 0 ) ;
        paint?.( context ) ;

        const blob = await encodeCanvas( canvas , wanted , quality ) ;

        if ( !blob )
        {
            throw new ImageCropError( 'encode' ) ;
        }

        return { file : imageFile( blob , file.name ) , height , width } ;
    }
    finally
    {
        decoded.release() ;
    }
} ;

export default cropImage ;
