import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import AudioRecorder from '../../src/components/media/AudioRecorder' ;
import ErrorLine     from '../../src/components/media/ErrorLine' ;
import FileDropzone  from '../../src/components/media/FileDropzone' ;
import PhotoCapture  from '../../src/components/media/PhotoCapture' ;
import media         from '../../src/@locale/components/media' ;

import { withLocale } from '../support/locale' ;

const ERROR  = 'Something is missing.' ;
const HELPER = 'As many as you like.' ;

const render = element => renderToStaticMarkup( withLocale( { components : { media : media.en } } , element ) ) ;

// The paragraph that holds a sentence, whole ; the zone writes its help elsewhere.
const lineOf = ( html , words ) => ( html.match( /<p [^>]*>.*?<\/p>/g ) ?? [] ).find( line => line.includes( words ) ) ;

describe( 'ErrorLine' , () =>
{
    test( 'an icon a screen reader does not read, then the sentence' , () =>
    {
        const html = render( <ErrorLine role="alert">{ ERROR }</ErrorLine> ) ;

        expect( html ).toStartWith( '<p class="flex items-start gap-1.5 text-xs text-error" role="alert"><svg' ) ;
        expect( html ).toContain( 'aria-hidden="true"' ) ;
        expect( html ).toContain( `wrap-anywhere">${ ERROR }</span>` ) ;
    } ) ;

    test( 'without its icon, it stays lined up' , () =>
    {
        const html = render( <ErrorLine icon={ false }>{ ERROR }</ErrorLine> ) ;

        expect( html ).not.toContain( '<svg' ) ;
        expect( html ).toContain( 'ps-5.5' ) ;
    } ) ;

    test( 'marks an error, never a help' , () =>
    {
        for ( const Component of [ AudioRecorder , FileDropzone , PhotoCapture ] )
        {
            const failed = render( <Component error={ ERROR } helper={ HELPER } onChange={ () => {} } /> ) ;
            const helped = render( <Component helper={ HELPER } onChange={ () => {} } /> ) ;

            expect( lineOf( failed , ERROR ) ).toContain( '<svg' ) ;
            expect( lineOf( helped , HELPER ) ?? '' ).not.toContain( '<svg' ) ;
            expect( helped ).toContain( HELPER ) ;
        }
    } ) ;
} ) ;
