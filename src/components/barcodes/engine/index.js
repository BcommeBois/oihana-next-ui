/**
 * The barcode reading engine : the browser's own `BarcodeDetector` where it
 * reads every requested format, ZXing in WebAssembly everywhere else.
 *
 * Kept in one module, as the map engine is, so the rest of the library never
 * names `zxing-wasm` : the optional peer is imported here and only here, and
 * only when it is needed — on a phone with a native detector, neither its
 * JavaScript nor its WebAssembly is ever downloaded.
 *
 * 🔑 **ZXing is called directly, not through a `BarcodeDetector` ponyfill.**
 * A ponyfill must return what the standard API returns — and the standard has
 * no field for the AIM symbology identifier. ZXing knows a GS1-128 from a plain
 * Code 128 (`]C1` against `]C0`) ; through a ponyfill that knowledge is thrown
 * away, and a pallet label `(00)…` reads as twenty digits like any other. Both
 * engines here return `symbologyIdentifier` and `contentType` beside the
 * standard fields, and `normalizeScan` makes the two agree.
 *
 * @module components/barcodes/engine
 */

/**
 * Where the WebAssembly reader is served, under its version.
 *
 * Mirrors `DESTINATION` in `scripts/copy-zxing-wasm.js` and `ZXING_PATH` in
 * the offline service worker — one decision, written on each side because
 * nothing can be imported across them.
 *
 * @type {string}
 */
export const ZXING_PATH = '/zxing' ;

/**
 * The formats read by default : those the library draws, under the names of
 * the Barcode Detection API — a GS1-128 reads as `code_128`, an ITF-14 as `itf`.
 *
 * @type {string[]}
 */
export const SCANNER_FORMATS = [ 'qr_code' , 'code_128' , 'ean_13' , 'ean_8' , 'upc_a' , 'itf' ] ;

/**
 * The formats looked for in a photo by default : those of the camera, and the
 * Data Matrix that the label of a carrier often holds.
 *
 * @type {string[]}
 */
export const PHOTO_FORMATS = [ ...SCANNER_FORMATS , 'data_matrix' ] ;

export const NATIVE = 'native' ;
export const ZXING  = 'zxing' ;

/**
 * The formats, from the names of the Barcode Detection API to ZXing's.
 *
 * @type {Object.<string,string>}
 */
export const ZXING_FORMATS =
{
    aztec       : 'Aztec' ,
    codabar     : 'Codabar' ,
    code_128    : 'Code128' ,
    code_39     : 'Code39' ,
    code_93     : 'Code93' ,
    data_matrix : 'DataMatrix' ,
    ean_13      : 'EAN13' ,
    ean_8       : 'EAN8' ,
    itf         : 'ITF' ,
    pdf417      : 'PDF417' ,
    qr_code     : 'QRCode' ,
    upc_a       : 'UPCA' ,
    upc_e       : 'UPCE' ,
} ;

const FROM_ZXING = Object.fromEntries( Object.entries( ZXING_FORMATS ).map( ( [ name , zxing ] ) => [ zxing , name ] ) ) ;

FROM_ZXING.ITF14 = 'itf' ;

let reader = null ;

/**
 * Starts the reader, pointed at the binary served by the application instead
 * of its default CDN.
 *
 * @returns {Promise<Object>} The `zxing-wasm/reader` module, its WebAssembly loaded.
 */
const startReader = async () =>
{
    const module = await import( /* turbopackOptional: true */ 'zxing-wasm/reader' ) ;

    const overrides =
    {
        locateFile : ( path , prefix ) => path.endsWith( '.wasm' ) ? `${ ZXING_PATH }/${ module.ZXING_WASM_VERSION }/${ path }` : prefix + path ,
    } ;

    try
    {
        await module.prepareZXingModule( { fireImmediately : true , overrides } ) ;
    }
    catch ( error )
    {
        // The module keeps a failed load as it keeps a good one : left there, no other try would ever fetch the file.
        module.purgeZXingModule() ;
        throw error ;
    }

    return module ;
} ;

/**
 * Loads the reader once. A load that failed is forgotten : the next call tries again.
 *
 * @returns {Promise<Object>} The `zxing-wasm/reader` module, ready to read.
 */
const loadReader = () =>
{
    reader ??= startReader().catch( error =>
    {
        reader = null ;
        throw error ;
    } ) ;

    return reader ;
} ;

/**
 * A detector with the shape of `BarcodeDetector`, reading through ZXing.
 *
 * Each frame is copied into a canvas, then handed to ZXing in « Plain » text
 * mode — the data as encoded, a GS1 separator where a FNC1 stood — with the
 * symbology identifier and the content type kept.
 */
class ZXingDetector
{
    /**
     * @param {Object} module - The `zxing-wasm/reader` module.
     * @param {string[]} formats - Under the names of the Barcode Detection API.
     */
    constructor( module , formats )
    {
        this.module  = module ;
        this.formats = formats.map( format => ZXING_FORMATS[ format ] ).filter( Boolean ) ;
        this.canvas  = null ;
    }

    /**
     * @param {HTMLVideoElement|HTMLImageElement|HTMLCanvasElement|ImageBitmap} source
     * @returns {Promise<Array<{ boundingBox : Object , contentType : string , cornerPoints : Array , format : string , rawValue : string , symbologyIdentifier : string }>>}
     */
    async detect( source )
    {
        const width  = source.videoWidth  || source.naturalWidth  || source.width ;
        const height = source.videoHeight || source.naturalHeight || source.height ;

        if ( !width || !height )
        {
            return [] ;
        }

        if ( !this.canvas || this.canvas.width !== width || this.canvas.height !== height )
        {
            this.canvas = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas( width , height ) : Object.assign( document.createElement( 'canvas' ) , { height , width } ) ;
        }

        const context = this.canvas.getContext( '2d' , { willReadFrequently : true } ) ;

        context.drawImage( source , 0 , 0 , width , height ) ;

        const results = await this.module.readBarcodes( context.getImageData( 0 , 0 , width , height ) ,
        {
            formats   : this.formats ,
            textMode  : 'Plain' ,
            tryHarder : true ,
        } ) ;

        return results.filter( result => result.isValid ).map( ( { contentType , format , position , symbologyIdentifier , text } ) =>
        {
            const { bottomLeft , bottomRight , topLeft , topRight } = position ;
            const xs = [ topLeft.x , topRight.x , bottomRight.x , bottomLeft.x ] ;
            const ys = [ topLeft.y , topRight.y , bottomRight.y , bottomLeft.y ] ;

            return {
                boundingBox  : { height : Math.max( ...ys ) - Math.min( ...ys ) , width : Math.max( ...xs ) - Math.min( ...xs ) , x : Math.min( ...xs ) , y : Math.min( ...ys ) } ,
                contentType ,
                cornerPoints : [ topLeft , topRight , bottomRight , bottomLeft ] ,
                format       : FROM_ZXING[ format ] ?? String( format ).toLowerCase() ,
                rawValue     : text ,
                symbologyIdentifier ,
            } ;
        } ) ;
    }
}

/**
 * Whether the browser's own detector reads every requested format.
 *
 * @param {string[]} formats
 * @returns {Promise<boolean>}
 */
const nativeReads = async formats =>
{
    const Detector = globalThis.BarcodeDetector ;

    if ( typeof Detector !== 'function' )
    {
        return false ;
    }

    try
    {
        const supported = await Detector.getSupportedFormats() ;
        return formats.every( format => supported.includes( format ) ) ;
    }
    catch
    {
        return false ;
    }
} ;

/**
 * Creates a detector for the requested formats.
 *
 * @param {string[]} [formats=SCANNER_FORMATS] - The formats to read, named as the Barcode Detection API names them.
 * @param {Object} [options]
 * @param {'auto'|'native'|'zxing'} [options.engine='auto'] - `auto` prefers the native detector ; `zxing`
 *        forces the WebAssembly one — the path of every iPhone, worth trying on a device that has both.
 * @returns {Promise<{ detector : { detect : Function } , engine : 'native'|'zxing' }>}
 * @throws {Error} When `native` is forced on a browser without it, or when the WebAssembly reader cannot be
 *         loaded : `zxing-wasm` is not installed, its file is not served, or there is no network. Calling again tries again.
 */
export const createDetector = async ( formats = SCANNER_FORMATS , { engine = 'auto' } = {} ) =>
{
    if ( engine !== ZXING && await nativeReads( formats ) )
    {
        return { detector : new globalThis.BarcodeDetector( { formats } ) , engine : NATIVE } ;
    }

    if ( engine === NATIVE )
    {
        throw new Error( 'This browser has no native BarcodeDetector for these formats.' ) ;
    }

    return { detector : new ZXingDetector( await loadReader() , formats ) , engine : ZXING } ;
} ;

/**
 * Fetches the WebAssembly reader ahead of need.
 *
 * Call it while online — at sign-in, on the home screen — on a device that will
 * scan offline : the offline service worker keeps the reader once fetched, so
 * the first scan without a network finds it. Does nothing where the native
 * detector reads every default format, nor on a server.
 *
 * @param {Object} [options]
 * @param {string[]} [options.formats=SCANNER_FORMATS] - The formats that will be read.
 * @param {boolean} [options.force=false] - Fetch it even where the native detector would do.
 * @returns {Promise<boolean>} Whether the reader is ready.
 *
 * @example
 * ```js
 * useEffect( () => { preloadScanner() ; } , [] ) ;
 * ```
 */
export const preloadScanner = async ( { formats = SCANNER_FORMATS , force = false } = {} ) =>
{
    if ( typeof window === 'undefined' )
    {
        return false ;
    }

    if ( !force && await nativeReads( formats ) )
    {
        return true ;
    }

    try
    {
        await loadReader() ;
        return true ;
    }
    catch
    {
        return false ;
    }
} ;
