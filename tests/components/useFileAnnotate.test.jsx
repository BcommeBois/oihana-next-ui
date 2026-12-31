import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FileDropzone    from '../../src/components/media/FileDropzone' ;
import useFileAnnotate from '../../src/components/media/annotator/useFileAnnotate' ;
import media           from '../../src/@locale/components/media' ;

import { withLocale } from '../support/locale' ;
import { runHook }    from '../support/hook' ;

const image = ( name , type = 'image/png' ) => new File( [ 'x' ] , name , { type } ) ;

const settle = () => new Promise( resolve => setTimeout( resolve , 20 ) ) ;

const dialogOf = hook => hook.current.modal.props.children.props ;

describe( 'useFileAnnotate' , () =>
{
    test( 'a still image has a button, when it is asked for' , () =>
    {
        const { can } = runHook( () => useFileAnnotate( true ) ).current ;

        expect( [ image( 'a.png' ) , image( 'a.heic' , '' ) , image( 'a.gif' , 'image/gif' ) , image( 'a.svg' , 'image/svg+xml' ) , image( 'a.pdf' , 'application/pdf' ) ].map( can ) ).toEqual( [ true , true , false , false , false ] ) ;
        expect( runHook( () => useFileAnnotate() ).current.can( image( 'a.png' ) ) ).toBe( false ) ;
    } ) ;

    test( 'annotated again from the image it was drawn on, with what was drawn' , async () =>
    {
        const hook = runHook( () => useFileAnnotate( { defaultLook : 'plain' } ) ) ;

        const source      = image( 'a.png' ) ;
        const annotated   = image( 'a.png' ) ;
        const shrunk      = image( 'a.jpg' , 'image/jpeg' ) ;
        const annotations = [ { id : 1 , type : 'arrow' } ] ;

        const asked = hook.current.ask( source ) ;
        await settle() ;
        expect( dialogOf( hook ) ).toMatchObject( { defaultLook : 'plain' , file : source } ) ;

        dialogOf( hook ).onDone( { annotations , file : annotated , height : 10 , width : 10 } ) ;
        expect( ( await asked ).file ).toBe( annotated ) ;

        hook.current.follow( annotated , shrunk ) ;
        hook.current.ask( shrunk ) ;
        await settle() ;

        expect( dialogOf( hook ).file ).toBe( source ) ;
        expect( dialogOf( hook ).defaultValue ).toBe( annotations ) ;
    } ) ;

    test( 'the button of the list, only with annotate' , () =>
    {
        const render = element => renderToStaticMarkup( withLocale( { components : { media : media.en } } , element ) ) ;
        const value  = [ { file : image( 'harbour.png' ) , id : 'a' , url : 'blob:a' } , { file : image( 'notes.pdf' , 'application/pdf' ) , id : 'b' } ] ;

        expect( render( <FileDropzone value={ value } /> ) ).not.toContain( 'Annotate' ) ;
        expect( render( <FileDropzone annotate value={ value } /> ) ).toContain( 'aria-label="Annotate “harbour.png”"' ) ;
        expect( render( <FileDropzone annotate value={ value } /> ) ).not.toContain( 'Annotate “notes.pdf”' ) ;
    } ) ;
} ) ;
