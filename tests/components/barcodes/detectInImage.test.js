import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import detectInImage from '../../../src/components/barcodes/engine/detectInImage' ;

import { PHOTO_FORMATS , SCANNER_FORMATS } from '../../../src/components/barcodes/engine' ;

import { NO_ENGINE , UNREADABLE } from '../../../src/helpers/barcodes/CodeReadingError' ;

const FILE    = new Blob( [ 'image' ] ) ;
const OPTIONS = { engine : 'native' , formats : [ 'ean_13' , 'qr_code' ] } ;

const DEGREES = 180 / Math.PI ;

/** A square code whose top left corner is at `x`, `y`. */
const code = ( rawValue , { format = 'ean_13' , size = 100 , tilt = 0 , x = 0 , y = 0 } = {} ) =>
{
    const cos = size * Math.cos( tilt / DEGREES ) ;
    const sin = size * Math.sin( tilt / DEGREES ) ;

    return {
        boundingBox  : { height : size , width : size , x , y } ,
        cornerPoints : [ { x , y } , { x : x + cos , y : y + sin } , { x : x + cos - sin , y : y + sin + cos } , { x : x - sin , y : y + cos } ] ,
        format ,
        rawValue ,
    } ;
} ;

describe( 'detectInImage' , () =>
{
    const { BarcodeDetector , createImageBitmap , document } = globalThis ;

    let read ;
    let readings ;
    let released ;
    let size ;

    beforeEach( () =>
    {
        read     = () => [] ;
        readings = [] ;
        released = 0 ;
        size     = { height : 1500 , width : 2000 } ;

        globalThis.createImageBitmap = async () => ( { ...size , close : () => { released++ ; } } ) ;

        globalThis.document =
        {
            createElement : () =>
            {
                const canvas = { angle : 0 , height : 0 , width : 0 } ;

                canvas.getContext = () => (
                {
                    drawImage : () => null ,
                    rotate    : radians => { canvas.angle = Math.round( radians * DEGREES * 10 ) / 10 ; } ,
                    scale     : () => null ,
                    translate : () => null ,
                } ) ;

                return canvas ;
            } ,
        } ;

        globalThis.BarcodeDetector = class
        {
            static getSupportedFormats = async () => OPTIONS.formats ;

            async detect( { angle = 0 , height , width } )
            {
                readings.push( { angle , height , width } ) ;
                return read( angle ) ;
            }
        } ;
    } ) ;

    afterEach( () =>
    {
        Object.assign( globalThis , { BarcodeDetector , createImageBitmap , document } ) ;
    } ) ;

    const angles = () => readings.map( ( { angle } ) => angle ) ;

    test( 'a straight code : one reading, the one of the scanner' , async () =>
    {
        read = () => [ code( '4006381333931' , { x : 40 , y : 30 } ) ] ;

        const codes = await detectInImage( FILE , OPTIONS ) ;

        expect( codes ).toHaveLength( 1 ) ;
        expect( codes[ 0 ] ).toMatchObject( { boundingBox : { x : 40 , y : 30 } , format : 'ean_13' , gs1 : false , rawValue : '4006381333931' , value : '4006381333931' } ) ;
        expect( readings ).toEqual( [ { angle : 0 , height : 1500 , width : 2000 } ] ) ;
        expect( released ).toBe( 1 ) ;
    } ) ;

    test( 'nothing : read again turned, then an empty list' , async () =>
    {
        expect( await detectInImage( FILE , OPTIONS ) ).toEqual( [] ) ;
        expect( angles() ).toEqual( [ 0 , 22.5 , 45 , 67.5 ] ) ;
        expect( released ).toBe( 1 ) ;
    } ) ;

    test( 'a code found once turned has its corners in the image' , async () =>
    {
        // At the centre of the turned canvas, straight in it.
        read = angle =>
        {
            const { height , width } = readings.at( -1 ) ;
            return angle === 45 ? [ code( 'A' , { x : width / 2 , y : height / 2 } ) ] : [] ;
        } ;

        const [ { cornerPoints : [ corner ] } ] = await detectInImage( FILE , OPTIONS ) ;

        expect( corner.x ).toBeCloseTo( 1000 ) ;
        expect( corner.y ).toBeCloseTo( 750 ) ;
        expect( angles() ).toEqual( [ 0 , 22.5 , 45 ] ) ;
    } ) ;

    test( 'a tilted label is straightened, for its other codes' , async () =>
    {
        const qrCode = code( 'https://example.com' , { format : 'qr_code' , tilt : 15 } ) ;

        read = angle => ( angle === -15 ? [ code( '4006381333931' ) , { ...qrCode , ...code( qrCode.rawValue , { format : 'qr_code' } ) } ] : [ qrCode ] ) ;

        const codes = await detectInImage( FILE , OPTIONS ) ;

        expect( codes.map( ( { format } ) => format ) ).toEqual( [ 'qr_code' , 'ean_13' ] ) ;
        expect( angles() ).toEqual( [ 0 , -15 ] ) ;
    } ) ;

    test( 'the same code twice is one reading' , async () =>
    {
        read = () => [ code( 'A' ) , code( 'A' , { x : 300 } ) , code( 'B' ) ] ;

        expect( ( await detectInImage( FILE , OPTIONS ) ).map( ( { value } ) => value ) ).toEqual( [ 'A' , 'B' ] ) ;
    } ) ;

    test( 'a Data Matrix is looked for by default, the camera leaves it out' , async () =>
    {
        const asked = [] ;

        globalThis.BarcodeDetector = class
        {
            static getSupportedFormats = async () => PHOTO_FORMATS ;
            constructor( { formats } ) { asked.push( formats ) ; }
            async detect() { return [ code( 'A' ) ] ; }
        } ;

        await detectInImage( FILE , { engine : 'native' } ) ;

        expect( asked ).toEqual( [ PHOTO_FORMATS ] ) ;
        expect( PHOTO_FORMATS ).toContain( 'data_matrix' ) ;
        expect( SCANNER_FORMATS ).not.toContain( 'data_matrix' ) ;
    } ) ;

    test( 'a small image is not enlarged' , async () =>
    {
        size = { height : 60 , width : 80 } ;
        read = () => [ code( 'A' ) ] ;

        await detectInImage( FILE , OPTIONS ) ;

        expect( readings ).toEqual( [ { angle : 0 , height : 60 , width : 80 } ] ) ;
    } ) ;

    test( 'no canvas is larger than what a phone takes' , async () =>
    {
        size = { height : 6000 , width : 8000 } ;

        await detectInImage( FILE , OPTIONS ) ;

        expect( readings ).toHaveLength( 4 ) ;

        for ( const { height , width } of readings )
        {
            expect( Math.max( height , width ) ).toBeLessThanOrEqual( 4096 ) ;
        }
    } ) ;

    test( 'an image that does not open, or an engine that is missing, is not « no code »' , async () =>
    {
        read = () => { throw new Error( 'Service unavailable' ) ; } ;

        await expect( detectInImage( FILE , OPTIONS ) ).rejects.toMatchObject( { message : 'Service unavailable' , reason : NO_ENGINE } ) ;
        expect( released ).toBe( 1 ) ;

        globalThis.createImageBitmap = async () => { throw new Error( 'No' ) ; } ;

        await expect( detectInImage( FILE , OPTIONS ) ).rejects.toMatchObject( { reason : UNREADABLE } ) ;

        delete globalThis.BarcodeDetector ;

        await expect( detectInImage( FILE , OPTIONS ) ).rejects.toMatchObject( { reason : NO_ENGINE } ) ;
    } ) ;
} ) ;
