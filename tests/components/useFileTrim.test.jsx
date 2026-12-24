import '../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import AudioRecorder from '../../src/components/media/AudioRecorder' ;
import FileDropzone  from '../../src/components/media/FileDropzone' ;
import UploadQueue   from '../../src/components/media/UploadQueue' ;
import useFileTrim   from '../../src/components/media/trimmer/useFileTrim' ;
import audioRecorder from '../../src/@locale/components/audioRecorder' ;
import media         from '../../src/@locale/components/media' ;

import { UPLOAD_STATUS } from '../../src/hooks/useUploadQueue' ;

import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;
import { FakeDocument }          from '../support/media' ;

const sound = ( name = 'harbour.mp3' , type = 'audio/mpeg' ) => new File( [ 'x' ] , name , { type } ) ;

const settle = () => new Promise( resolve => setTimeout( resolve , 20 ) ) ;

/** The dialog of a hook, or of a component run as one. */
const dialogOf = tree => findElement( tree , ( { props } ) => props.event === 'onTrim' )?.props ;

const label = 'Cut “harbour.mp3”' ;

describe( 'useFileTrim' , () =>
{
    test( 'cut again from the whole sound, with its extract and what was known of it' , async () =>
    {
        const hook = runHook( () => useFileTrim( { minDuration : 2 } ) ) ;

        const source = sound() ;
        const cut    = sound() ;

        const asked = hook.current.ask( source , { duration : 9 , kind : 'audio' , peaks : [ 1 ] } ) ;
        await settle() ;

        expect( dialogOf( hook.current.modal ) ).toMatchObject( { duration : 9 , file : source , minDuration : 2 , peaks : [ 1 ] } ) ;
        expect( dialogOf( hook.current.modal ) ).not.toHaveProperty( 'kind' ) ;

        dialogOf( hook.current.modal ).onDone( { duration : 4 , end : 6 , file : cut , peaks : [ 0 ] , start : 2 } ) ;
        expect( ( await asked ).file ).toBe( cut ) ;

        hook.current.ask( cut , { duration : 4 , peaks : [ 0 ] } ) ;
        await settle() ;

        expect( dialogOf( hook.current.modal ) ).toMatchObject( { defaultValue : { end : 6 , start : 2 } , duration : 9 , file : source , peaks : [ 1 ] } ) ;
    } ) ;
} ) ;

describe( 'the « Cut » button' , () =>
{
    const render = element => renderToStaticMarkup( withLocale( { components : { audioRecorder : audioRecorder.en , media : media.en } } , element ) ) ;

    const { document } = globalThis ;

    afterEach( () =>
    {
        globalThis.document = document ;
    } ) ;

    const NOTE = { duration : 3 , file : sound() , peaks : [ 0 , 1 ] } ;

    test( 'of the recorder, and of the drop zone : only with trim, and only on a sound' , () =>
    {
        expect( render( <AudioRecorder value={ NOTE } /> ) ).not.toContain( '>Cut<' ) ;
        expect( render( <AudioRecorder trim value={ NOTE } /> ) ).toContain( 'Cut' ) ;
        expect( render( <AudioRecorder trim /> ) ).not.toContain( 'Cut' ) ;

        const value = [ { file : sound() , id : 'a' } , { file : sound( 'a.pdf' , 'application/pdf' ) , id : 'b' } ] ;

        expect( render( <FileDropzone value={ value } /> ) ).not.toContain( label ) ;

        const html = render( <FileDropzone trim value={ value } /> ) ;

        expect( html ).toContain( label ) ;
        expect( html ).not.toContain( 'Cut “a.pdf”' ) ;
    } ) ;

    test( 'of the queue, as long as the file has not been asked to leave' , () =>
    {
        const file = sound() ;

        const queue = props => render( <UploadQueue queue={ { items : [ { file , id : 'a' , name : file.name , ratio : 0 , size : 1 , status : UPLOAD_STATUS.READY , type : file.type , ...props } ] , replace() {} } } trim /> ) ;

        expect( queue() ).toContain( label ) ;
        expect( queue( { status : UPLOAD_STATUS.PREPARING } ) ).toContain( label ) ;

        for ( const props of [ { asked : true , status : UPLOAD_STATUS.PREPARING } , { status : UPLOAD_STATUS.SENDING } , { status : UPLOAD_STATUS.DONE } ] )
        {
            expect( queue( props ) ).not.toContain( label ) ;
        }
    } ) ;

    test( 'the note once cut goes to onChange, and nothing when it was given up or left whole' , async () =>
    {
        globalThis.document = new FakeDocument() ;

        const heard = [] ;

        const field = runHook( () => AudioRecorder( { onChange : note => heard.push( note ) , trim : true , value : NOTE } ) ) ;

        const press = () => findElement( field.current , ( { props } ) => props.children === 'Cut' ).props.onClick() ;

        const answer = async result =>
        {
            const done = press() ;
            await settle() ;
            dialogOf( field.current ).onDone( result ) ;
            await done ;
        } ;

        await answer( null ) ;
        await answer( { duration : 3 , end : 3 , file : NOTE.file , peaks : [ 0 , 1 ] , start : 0 } ) ;

        expect( heard ).toEqual( [] ) ;

        const file = sound() ;

        await answer( { duration : 1 , end : 2 , file , peaks : [ 1 ] , start : 1 } ) ;

        expect( heard ).toEqual( [ { duration : 1 , file , peaks : [ 1 ] } ] ) ;
    } ) ;
} ) ;
