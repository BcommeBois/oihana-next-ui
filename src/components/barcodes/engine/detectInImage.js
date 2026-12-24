import CodeReadingError , { NO_ENGINE , UNREADABLE } from '../../../helpers/barcodes/CodeReadingError' ;

import labelTilt     from '../../../helpers/barcodes/labelTilt' ;
import normalizeScan from '../../../helpers/barcodes/normalizeScan' ;

import decodeImage from '../../../helpers/images/decodeImage' ;
import turnWithin  from '../../../helpers/images/turnWithin' ;

import delay from '../../../helpers/promises/delay' ;

import { createDetector , PHOTO_FORMATS } from './index' ;

/** An image smaller than this, on its longest side, may have bars too thin to be read, or read right. */
export const SMALL_IMAGE = 1200 ;

/** Safari on a phone refuses a canvas of more than 4096 × 4096 pixels. */
const MAX_SIZE = 4096 ;

/** A linear code is not read past 10 degrees or so : with these turns, one of them is always close enough. */
const TURNS = [ 0 , 22.5 , 45 , 67.5 ] ;

const QUARTER_TURN = 90 ;

/** Below it, in degrees, a label is straight. */
const STRAIGHT = 4 ;

/**
 * @param {Object} source - What `decodeImage` gives.
 * @param {Object} turned - What `turnWithin` gives.
 * @returns {HTMLCanvasElement}
 */
const draw = ( { height , source , width } , turned ) =>
{
    const canvas = Object.assign( document.createElement( 'canvas' ) , { height : turned.height , width : turned.width } ) ;

    const context = canvas.getContext( '2d' ) ;

    context.translate( turned.width / 2 , turned.height / 2 ) ;
    context.rotate( turned.radians ) ;
    context.scale( turned.scale , turned.scale ) ;
    context.drawImage( source , -width / 2 , -height / 2 , width , height ) ;

    return canvas ;
} ;

const boxOf = points =>
{
    const xs = points.map( ( { x } ) => x ) ;
    const ys = points.map( ( { y } ) => y ) ;

    const x = Math.min( ...xs ) ;
    const y = Math.min( ...ys ) ;

    return { height : Math.max( ...ys ) - y , width : Math.max( ...xs ) - x , x , y } ;
} ;

/**
 * Reads the codes of an image : a photo of a label, a screenshot.
 *
 * The reading is the one of {@link module:components/barcodes/BarcodeScanner},
 * with the same engines and the same fields ; the corners are in the pixels of the
 * image, upright. The same code twice in the image is one reading.
 *
 * 🔑 **A tilted label is read too.** The engine finds a QR code at any angle, but not
 * a linear one past 10 degrees or so. An image where nothing is found is read again,
 * turned ; and once a code is found tilted, the image is straightened and read
 * once more, for the other codes of the label.
 *
 * ⚠️ Give the original of a photo, not its thumbnail : the thinnest bars need two or three
 * pixels. A small image is not enlarged : the engine then reads codes that are not there.
 *
 * No HTTPS needed with ZXing, unlike the camera. Nothing leaves the device. Browser only.
 *
 * @module components/barcodes/engine/detectInImage
 *
 * @param {Blob} file
 * @param {Object} [options]
 * @param {'auto'|'native'|'zxing'} [options.engine='auto']
 * @param {string[]} [options.formats] - Defaults to `PHOTO_FORMATS`.
 * @returns {Promise<Array<{ boundingBox : Object , cornerPoints : Array , elements : ?Array , format : string , gs1 : boolean , rawValue : string , symbology : ?string , value : string }>>} Empty when there is no code to read.
 * @throws {CodeReadingError} When the engine is missing (`reason` is `noEngine`), or the browser cannot open the image (`unreadable`).
 *
 * @example
 * ```js
 * const [ code ] = await detectInImage( file , { formats : [ 'ean_13' ] } ) ;
 *
 * code?.value ; // '4006381333931'
 * ```
 */
const detectInImage = async ( file , { engine = 'auto' , formats = PHOTO_FORMATS } = {} ) =>
{
    const { detector } = await createDetector( formats , { engine } ).catch( error =>
    {
        throw new CodeReadingError( NO_ENGINE , error ) ;
    } ) ;

    const image = await decodeImage( file ).catch( error =>
    {
        throw new CodeReadingError( UNREADABLE , error ) ;
    } ) ;

    const found = new Map() ;

    const read = async angle =>
    {
        // The page draws between two readings.
        await delay( 0 ) ;

        const turned = turnWithin( image.width , image.height , angle , MAX_SIZE ) ;
        const asIs   = angle === 0 && turned.scale === 1 ;
        const canvas = asIs ? null : draw( image , turned ) ;

        const codes = await detector.detect( canvas ?? image.source ).catch( error =>
        {
            throw new CodeReadingError( NO_ENGINE , error ) ;
        } ) ;

        if ( canvas )
        {
            // Safari keeps the memory of a canvas for a while, unless it is emptied.
            canvas.width = 0 ;
        }

        for ( const code of codes )
        {
            const reading      = normalizeScan( code ) ;
            const cornerPoints = Array.from( code.cornerPoints ?? [] , point => asIs ? point : turned.restore( point ) ) ;

            // A code read again is kept : straightened, the engine gives better corners.
            found.set( `${ reading.format }:${ reading.value }` , { ...reading , boundingBox : asIs ? code.boundingBox : boxOf( cornerPoints ) , cornerPoints } ) ;
        }
    } ;

    try
    {
        let last = 0 ;

        for ( const angle of TURNS )
        {
            await read( angle ) ;

            last = angle ;

            if ( found.size > 0 )
            {
                break ;
            }
        }

        const tilt = labelTilt( found.values() ) ;

        // How the label lay in the last reading, a quarter turn aside.
        const left = tilt + last - Math.round( ( tilt + last ) / QUARTER_TURN ) * QUARTER_TURN ;

        if ( found.size > 0 && Math.abs( left ) > STRAIGHT )
        {
            await read( -tilt ) ;
        }
    }
    finally
    {
        image.release() ;
    }

    return [ ...found.values() ] ;
} ;

export default detectInImage ;
