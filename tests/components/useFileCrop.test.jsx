import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FileDropzone from '../../src/components/media/FileDropzone' ;
import PhotoCapture from '../../src/components/media/PhotoCapture' ;
import UploadQueue  from '../../src/components/media/UploadQueue' ;
import useFileCrop  from '../../src/components/media/cropper/useFileCrop' ;
import media        from '../../src/@locale/components/media' ;

import { UPLOAD_STATUS } from '../../src/hooks/useUploadQueue' ;

import { withLocale } from '../support/locale' ;
import { runHook }    from '../support/hook' ;

const image = ( name , type = 'image/png' ) => new File( [ 'x' ] , name , { type } ) ;

const FRAME = { crop : { height : 10 , width : 10 , x : 0 , y : 0 } , flip : false , rotation : 90 } ;

const settle = () => new Promise( resolve => setTimeout( resolve , 20 ) ) ;

const dialogOf = hook => hook.current.modal.props.children.props ;

describe( 'useFileCrop' , () =>
{
    test( 'which files have a button, and which are asked for' , () =>
    {
        const { can , mustAsk } = runHook( () => useFileCrop( { required : true } ) ).current ;

        expect( [ image( 'a.png' ) , image( 'a.heic' , '' ) , image( 'a.gif' , 'image/gif' ) , image( 'a.pdf' , 'application/pdf' ) , image( 'a.glb' , '' ) ].map( can ) ).toEqual( [ true , true , false , false , false ] ) ;
        expect( [ image( 'a.png' ) , image( 'a.gif' , 'image/gif' ) , image( 'a.pdf' , 'application/pdf' ) ].map( mustAsk ) ).toEqual( [ true , true , false ] ) ;

        expect( runHook( () => useFileCrop() ).current.can( image( 'a.png' ) ) ).toBe( false ) ;
        expect( runHook( () => useFileCrop( true ) ).current.mustAsk( image( 'a.png' ) ) ).toBe( false ) ;
    } ) ;

    test( 'a dialog for each image, none given up is cropped' , async () =>
    {
        const hook = runHook( () => useFileCrop( { round : true } , { minWidth : 800 } ) ) ;

        expect( hook.current.modal ).toBe( null ) ;

        const source = image( 'a.png' ) ;
        const asked  = hook.current.ask( source ) ;
        await settle() ;

        expect( dialogOf( hook ) ).toMatchObject( { file : source , minWidth : 800 , round : true } ) ;

        dialogOf( hook ).onDone( null ) ;
        expect( await asked ).toBe( null ) ;
    } ) ;

    test( 'cropped again from where it came, whatever was made of it since' , async () =>
    {
        const hook = runHook( () => useFileCrop( true ) ) ;

        const source  = image( 'a.png' ) ;
        const cropped = image( 'a.png' ) ;
        const shrunk  = image( 'a.jpg' , 'image/jpeg' ) ;

        const asked = hook.current.ask( source ) ;
        await settle() ;
        dialogOf( hook ).onDone( { file : cropped , ...FRAME } ) ;

        expect( ( await asked ).file ).toBe( cropped ) ;

        hook.current.follow( cropped , shrunk ) ;
        hook.current.ask( shrunk ) ;
        await settle() ;

        expect( dialogOf( hook ).file ).toBe( source ) ;
        expect( dialogOf( hook ).defaultValue ).toEqual( FRAME ) ;
    } ) ;
} ) ;

describe( 'the button of the three lists' , () =>
{
    const render = element => renderToStaticMarkup( withLocale( { components : { media : media.en } } , element ) ) ;

    const file = image( 'harbour.png' ) ;

    test( 'only with crop' , () =>
    {
        const value = [ { file , id : 'a' , size : 1 , url : 'blob:a' } ] ;

        expect( render( <FileDropzone value={ value } /> ) ).not.toContain( 'Crop “harbour.png”' ) ;
        expect( render( <FileDropzone crop value={ value } /> ) ).toContain( 'aria-label="Crop “harbour.png”"' ) ;

        expect( render( <PhotoCapture value={ value } /> ) ).not.toContain( 'Crop photo 1' ) ;
        expect( render( <PhotoCapture crop value={ value } /> ) ).toContain( 'aria-label="Crop photo 1"' ) ;
    } ) ;

    test( 'in the queue, as long as the file has not been asked to leave' , () =>
    {
        const queue = props => render( <UploadQueue crop queue={ { items : [ { file , id : 'a' , name : file.name , ratio : 0 , size : 1 , status : UPLOAD_STATUS.READY , type : file.type , ...props } ] , replace() {} } } /> ) ;

        expect( queue() ).toContain( 'Crop “harbour.png”' ) ;
        expect( queue( { status : UPLOAD_STATUS.PREPARING } ) ).toContain( 'Crop “harbour.png”' ) ;

        for ( const props of [ { asked : true , status : UPLOAD_STATUS.PREPARING } , { status : UPLOAD_STATUS.WAITING } , { status : UPLOAD_STATUS.SENDING } , { status : UPLOAD_STATUS.DONE } , { status : UPLOAD_STATUS.REFUSED } ] )
        {
            expect( queue( props ) ).not.toContain( 'Crop “harbour.png”' ) ;
        }
    } ) ;
} ) ;
