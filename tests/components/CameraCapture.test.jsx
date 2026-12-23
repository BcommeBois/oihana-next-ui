import '../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import cameraCapture from '../../src/@locale/components/cameraCapture' ;

import CameraCapture      from '../../src/components/media/CameraCapture' ;
import CameraCaptureModal from '../../src/components/media/CameraCaptureModal' ;
import PhotoCapture       from '../../src/components/media/PhotoCapture' ;
import CameraStage        from '../../src/components/media/camera/CameraStage' ;

import fileStamp    from '../../src/helpers/files/fileStamp' ;
import captureFrame from '../../src/helpers/images/captureFrame' ;

import { STREAM_STATUS } from '../../src/hooks/useMediaStream' ;

import { withLocale } from '../support/locale' ;

const labels = cameraCapture.fr ;

const render = element => renderToStaticMarkup( withLocale( { components : { cameraCapture : labels } } , element ) ) ;

const countOf = ( html , text ) => html.split( text ).length - 1 ;

describe( 'CameraCapture' , () =>
{
    test( 'a named button that waits for the camera, and a file when it is offered' , () =>
    {
        const html = render( <CameraCapture /> ) ;

        expect( html ).toContain( 'aria-label="Prendre la photo"' ) ;
        expect( html ).toContain( 'disabled=""' ) ;
        expect( html ).not.toContain( 'Choisir un fichier' ) ;
        expect( render( <CameraCapture onChooseFile={ () => {} } /> ) ).toContain( 'Choisir un fichier' ) ;

        // No camera asked for behind a closed dialog.
        expect( render( <CameraCaptureModal /> ) ).not.toContain( '<video' ) ;
    } ) ;

    test( 'what it shows : a mirror, the photo, or why there is nothing' , () =>
    {
        const stage = props => render( <CameraStage labels={ labels } left={ 0 } ratio={ 4 / 3 } status={ STREAM_STATUS.LIVE } { ...props } /> ) ;

        expect( stage( { mirrored : true } ) ).toContain( '-scale-x-100' ) ;
        expect( stage() ).not.toContain( '-scale-x-100' ) ;
        expect( stage() ).toContain( 'aspect-ratio:1.33' ) ;
        expect( stage( { left : 3 } ) ).toContain( '>3</span>' ) ;
        expect( stage( { shot : { url : 'blob:a' } } ) ).toContain( 'alt="La photo prise"' ) ;

        for ( const status of [ 'busy' , 'denied' , 'error' , 'insecure' , 'noDevice' ] )
        {
            const html = stage( { status } ) ;

            expect( html ).toContain( labels.errors[ status ] ) ;
            expect( html.includes( 'Réessayer' ) ).toBe( status !== 'insecure' ) ;
        }

        // The photo taken stays, whatever becomes of the camera.
        expect( stage( { shot : { url : 'blob:a' } , status : 'noDevice' } ) ).not.toContain( labels.errors.noDevice ) ;
    } ) ;

    test( 'the field has a way to a file with webcam' , () =>
    {
        expect( countOf( render( <PhotoCapture /> ) , 'type="file"' ) ).toBe( 1 ) ;
        expect( countOf( render( <PhotoCapture webcam /> ) , 'type="file"' ) ).toBe( 2 ) ;
        expect( countOf( render( <PhotoCapture allowGallery webcam /> ) , 'type="file"' ) ).toBe( 2 ) ;
    } ) ;
} ) ;

describe( 'captureFrame' , () =>
{
    const real = globalThis.document ;

    afterEach( () =>
    {
        globalThis.document = real ;
    } ) ;

    test( 'the image as the camera gives it, never mirrored' , async () =>
    {
        const drawn  = [] ;
        const canvas = { getContext : () => ( { drawImage : ( ...args ) => drawn.push( args ) } ) , toBlob : ( done , type ) => done( new Blob( [ 'x' ] , { type } ) ) } ;

        globalThis.document = { createElement : () => canvas } ;

        const video = { videoHeight : 720 , videoWidth : 1280 } ;

        const { file , height , width } = await captureFrame( video , `photo-${ fileStamp( new Date( 2026 , 11 , 23 , 14 , 5 , 9 ) ) }` ) ;

        expect( [ file.name , file.type , width , height ] ).toEqual( [ 'photo-2026-12-23-140509.jpg' , 'image/jpeg' , 1280 , 720 ] ) ;
        expect( drawn ).toEqual( [ [ video , 0 , 0 , 1280 , 720 ] ] ) ;
        expect( captureFrame( { videoHeight : 0 , videoWidth : 0 } , 'photo' ) ).rejects.toThrow() ;
    } ) ;
} ) ;
