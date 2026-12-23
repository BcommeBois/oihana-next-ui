import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import cropImage , { isCroppable , MAX_CANVAS_PIXELS } from '../../../src/helpers/images/cropImage' ;

import fitCrop    from '../../../src/helpers/images/crop/fitCrop' ;
import mirrorCrop from '../../../src/helpers/images/crop/mirrorCrop' ;
import moveCrop   from '../../../src/helpers/images/crop/moveCrop' ;
import placeCrop  from '../../../src/helpers/images/crop/placeCrop' ;
import resizeCrop , { CROP_HANDLES } from '../../../src/helpers/images/crop/resizeCrop' ;
import roundCrop  from '../../../src/helpers/images/crop/roundCrop' ;
import turnCrop   from '../../../src/helpers/images/crop/turnCrop' ;

const bounds = { height : 80 , width : 100 } ;

const rect = ( x , y , width , height ) => ( { height , width , x , y } ) ;

const inside = ( { height , width , x , y } , { height : high , width : wide } = bounds ) =>
    x >= -1e-9 && y >= -1e-9 && x + width <= wide + 1e-9 && y + height <= high + 1e-9 ;

describe( 'moveCrop, mirrorCrop, turnCrop, roundCrop' , () =>
{
    test( 'a crop stays in the image' , () =>
    {
        expect( moveCrop( rect( 10 , 10 , 50 , 50 ) , { dx : 100 , dy : -100 } , bounds ) ).toEqual( rect( 50 , 0 , 50 , 50 ) ) ;
    } ) ;

    test( 'four quarter turns, or two mirrors, bring it back' , () =>
    {
        const crop = rect( 5 , 10 , 30 , 20 ) ;

        let turned = crop ;
        let size   = bounds ;

        for ( let turn = 0 ; turn < 4 ; turn++ )
        {
            turned = turnCrop( turned , size ) ;
            size   = { height : size.width , width : size.height } ;
            expect( inside( turned , size ) ).toBe( true ) ;
        }

        expect( turned ).toEqual( crop ) ;
        expect( turnCrop( turnCrop( crop , bounds ) , { height : 100 , width : 80 } , false ) ).toEqual( crop ) ;
        expect( mirrorCrop( mirrorCrop( crop , bounds ) , bounds ) ).toEqual( crop ) ;
    } ) ;

    test( 'the top left corner goes to the top right one, clockwise' , () =>
    {
        expect( turnCrop( rect( 0 , 0 , 30 , 10 ) , bounds ) ).toEqual( rect( 70 , 0 , 10 , 30 ) ) ;
        expect( turnCrop( rect( 0 , 0 , 30 , 10 ) , bounds , false ) ).toEqual( rect( 0 , 70 , 10 , 30 ) ) ;
    } ) ;

    test( 'whole pixels, still in the image' , () =>
    {
        expect( roundCrop( rect( 49.6 , 0.2 , 50.4 , 0.1 ) , bounds ) ).toEqual( rect( 50 , 0 , 50 , 1 ) ) ;
        expect( roundCrop( rect( 49.5 , 0 , 50.5 , 80 ) , bounds ) ).toEqual( rect( 49 , 0 , 51 , 80 ) ) ;
    } ) ;
} ) ;

describe( 'fitCrop' , () =>
{
    test( 'the largest square of a whole image' , () =>
    {
        expect( fitCrop( rect( 0 , 0 , 100 , 80 ) , { aspect : 1 , bounds } ) ).toEqual( rect( 10 , 0 , 80 , 80 ) ) ;
    } ) ;

    test( 'free, or already in proportion : the same one' , () =>
    {
        const crop = rect( 3 , 4 , 32 , 18 ) ;
        expect( fitCrop( crop , { bounds } ) ).toBe( crop ) ;
        expect( fitCrop( crop , { aspect : 16 / 9 , bounds } ) ).toBe( crop ) ;
    } ) ;

    test( 'in a corner, it does not go out' , () =>
    {
        const crop = fitCrop( rect( 0 , 0 , 10 , 80 ) , { aspect : 2 , bounds } ) ;
        expect( crop.width / crop.height ).toBeCloseTo( 2 ) ;
        expect( inside( crop ) ).toBe( true ) ;
    } ) ;
} ) ;

describe( 'resizeCrop' , () =>
{
    const crop = rect( 20 , 20 , 40 , 40 ) ;

    test( 'free : the edge across does not move' , () =>
    {
        expect( resizeCrop( crop , CROP_HANDLES.bottomRight , { dx : 10 , dy : 5 } , { bounds } ) ).toEqual( rect( 20 , 20 , 50 , 45 ) ) ;
        expect( resizeCrop( crop , CROP_HANDLES.topLeft , { dx : -5 , dy : 10 } , { bounds } ) ).toEqual( rect( 15 , 30 , 45 , 30 ) ) ;
        expect( resizeCrop( crop , CROP_HANDLES.top , { dx : 30 , dy : -10 } , { bounds } ) ).toEqual( rect( 20 , 10 , 40 , 50 ) ) ;
    } ) ;

    test( 'free : neither out of the image, nor under the least size' , () =>
    {
        expect( resizeCrop( crop , CROP_HANDLES.bottomRight , { dx : 500 , dy : 500 } , { bounds } ) ).toEqual( rect( 20 , 20 , 80 , 60 ) ) ;
        expect( resizeCrop( crop , CROP_HANDLES.left , { dx : 500 } , { bounds , min : { width : 8 } } ) ).toEqual( rect( 52 , 20 , 8 , 40 ) ) ;
    } ) ;

    test( 'in proportion, whatever the handle and however far it is pulled' , () =>
    {
        for ( const aspect of [ 1 , 16 / 9 , 3 / 4 ] )
        {
            const from = fitCrop( crop , { aspect , bounds } ) ;

            for ( const handle of Object.values( CROP_HANDLES ) )
            {
                for ( const by of [ { dx : 7 , dy : 3 } , { dx : 500 , dy : 500 } , { dx : -500 , dy : -500 } , { dx : 0 , dy : -9 } ] )
                {
                    const next = resizeCrop( from , handle , by , { aspect , bounds , min : { height : 5 , width : 5 } } ) ;

                    expect( next.width / next.height ).toBeCloseTo( aspect ) ;
                    expect( inside( next ) ).toBe( true ) ;
                    expect( Math.min( next.width , next.height ) ).toBeGreaterThanOrEqual( 5 - 1e-9 ) ;

                    if ( handle.x > 0 )
                    {
                        expect( next.x ).toBeCloseTo( from.x ) ;
                    }

                    if ( handle.y < 0 )
                    {
                        expect( next.y + next.height ).toBeCloseTo( from.y + from.height ) ;
                    }
                }
            }
        }
    } ) ;
} ) ;

describe( 'placeCrop' , () =>
{
    test( 'the size typed, the corner moved only when there is no room' , () =>
    {
        expect( placeCrop( rect( 40 , 0 , 50 , 50 ) , { width : 55 } , { bounds } ) ).toEqual( rect( 40 , 0 , 55 , 50 ) ) ;
        expect( placeCrop( rect( 40 , 0 , 50 , 50 ) , { width : 900 } , { bounds } ) ).toEqual( rect( 0 , 0 , 100 , 50 ) ) ;
        expect( placeCrop( rect( 40 , 0 , 50 , 50 ) , { x : 99 , y : -4 } , { bounds } ) ).toEqual( rect( 50 , 0 , 50 , 50 ) ) ;
    } ) ;

    test( 'in proportion, the other side follows' , () =>
    {
        expect( placeCrop( rect( 0 , 0 , 20 , 10 ) , { height : 30 } , { aspect : 2 , bounds } ) ).toEqual( rect( 0 , 0 , 60 , 30 ) ) ;
        expect( placeCrop( rect( 0 , 0 , 20 , 10 ) , { width : 40 } , { aspect : 2 , bounds } ) ).toEqual( rect( 0 , 0 , 40 , 20 ) ) ;
    } ) ;
} ) ;

describe( 'cropImage' , () =>
{
    const real = { createImageBitmap : globalThis.createImageBitmap , document : globalThis.document } ;

    let calls ;
    let canvas ;
    let size ;
    let written ;

    beforeEach( () =>
    {
        calls   = [] ;
        size    = { height : 800 , width : 1200 } ;
        written = null ;

        globalThis.createImageBitmap = async () => ( { ...size , close : () => calls.push( [ 'close' ] ) } ) ;
        globalThis.document =
        {
            createElement : () =>
            {
                const context = Object.fromEntries( [ 'drawImage' , 'fillRect' , 'rotate' , 'scale' , 'translate' ].map( name => [ name , ( ...args ) => calls.push( [ name , ...args ] ) ] ) ) ;

                canvas =
                {
                    getContext : () => context ,
                    toBlob     : ( done , type ) => done( new Blob( [ 'x' ] , { type : written ?? type } ) ) ,
                } ;

                return canvas ;
            } ,
        } ;
    } ) ;

    afterEach( () =>
    {
        Object.assign( globalThis , real ) ;
    } ) ;

    const image = ( name , type ) => new File( [ 'x' , '' ] , name , { type } ) ;

    // Where a point of the image goes on the canvas.
    const place = ( x , y ) =>
    {
        let matrix = [ 1 , 0 , 0 , 1 , 0 , 0 ] ;

        const by = ( [ a , b , c , d , e , f ] ) =>
        {
            const [ g , h , i , j , k , l ] = matrix ;
            matrix = [ g * a + i * b , h * a + j * b , g * c + i * d , h * c + j * d , g * e + i * f + k , h * e + j * f + l ] ;
        } ;

        for ( const [ name , ...args ] of calls )
        {
            switch ( name )
            {
                case 'rotate'    : by( [ Math.cos( args[ 0 ] ) , Math.sin( args[ 0 ] ) , -Math.sin( args[ 0 ] ) , Math.cos( args[ 0 ] ) , 0 , 0 ] ) ; break ;
                case 'scale'     : by( [ args[ 0 ] , 0 , 0 , args[ 1 ] , 0 , 0 ] ) ; break ;
                case 'translate' : by( [ 1 , 0 , 0 , 1 , ...args ] ) ; break ;
                default          : break ;
            }
        }

        const [ a , b , c , d , e , f ] = matrix ;
        return [ Math.round( a * x + c * y + e ) , Math.round( b * x + d * y + f ) ] ;
    } ;

    test( 'the crop, shrunk' , async () =>
    {
        const { file , height , width } = await cropImage( image( 'harbour.heic' , 'image/heic' ) , { crop : { height : 800 , width : 800 , x : 200 , y : 0 } , maxSize : 400 } ) ;

        expect( [ width , height , canvas.width , canvas.height ] ).toEqual( [ 400 , 400 , 400 , 400 ] ) ;
        expect( place( 200 , 0 ) ).toEqual( [ 0 , 0 ] ) ;
        expect( place( 1000 , 800 ) ).toEqual( [ 400 , 400 ] ) ;
        expect( [ file.name , file.type ] ).toEqual( [ 'harbour.jpg' , 'image/jpeg' ] ) ;
        expect( calls.at( -1 ) ).toEqual( [ 'close' ] ) ;
    } ) ;

    test( 'every turn, mirrored or not, fills the canvas' , async () =>
    {
        const corners = { 0 : [ 0 , 0 ] , 90 : [ 800 , 0 ] , 180 : [ 1200 , 800 ] , 270 : [ 0 , 1200 ] } ;

        for ( const [ rotation , [ x , y ] ] of Object.entries( corners ) )
        {
            for ( const flip of [ false , true ] )
            {
                calls = [] ;

                const { width } = await cropImage( image( 'a.jpg' , 'image/jpeg' ) , { flip , rotation : Number( rotation ) } ) ;

                expect( width ).toBe( Number( rotation ) % 180 === 0 ? 1200 : 800 ) ;
                expect( place( 0 , 0 ) ).toEqual( [ flip ? width - x : x , y ] ) ;
            }
        }
    } ) ;

    test( 'a PNG and a WebP keep their type and their transparency' , async () =>
    {
        const png = await cropImage( image( 'logo.png' , 'image/png' ) ) ;
        expect( png.file.name ).toBe( 'logo.png' ) ;

        // A browser that does not write WebP.
        written = 'image/png' ;
        const webp = await cropImage( image( 'logo.webp' , 'image/webp' ) ) ;
        expect( webp.file.name ).toBe( 'logo.png' ) ;

        expect( calls.some( ( [ name ] ) => name === 'fillRect' ) ).toBe( false ) ;
    } ) ;

    test( 'never more than a canvas holds, never enlarged' , async () =>
    {
        size = { height : 6000 , width : 8000 } ;

        const { height , width } = await cropImage( image( 'large.jpg' , 'image/jpeg' ) ) ;

        expect( width * height ).toBeLessThanOrEqual( MAX_CANVAS_PIXELS ) ;
        expect( width / height ).toBeCloseTo( 4 / 3 , 2 ) ;

        expect( ( await cropImage( image( 'a.jpg' , 'image/jpeg' ) , { crop : rect( 0 , 0 , 50 , 50 ) , maxSize : 400 } ) ).width ).toBe( 50 ) ;
    } ) ;

    test( 'says why it could not' , async () =>
    {
        expect( isCroppable( image( 'a.heic' , '' ) ) ).toBe( true ) ;
        expect( cropImage( image( 'a.gif' , 'image/gif' ) ) ).rejects.toMatchObject( { reason : 'type' } ) ;
        expect( cropImage( image( 'a.pdf' , 'application/pdf' ) ) ).rejects.toMatchObject( { reason : 'type' } ) ;

        globalThis.createImageBitmap = async () => { throw new Error( 'no' ) ; } ;
        expect( cropImage( image( 'a.heic' , 'image/heic' ) ) ).rejects.toMatchObject( { reason : 'decode' } ) ;
    } ) ;
} ) ;
