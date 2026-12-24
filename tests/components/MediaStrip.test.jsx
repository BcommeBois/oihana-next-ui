import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import mediaViewer from '../../src/@locale/components/mediaViewer' ;

import MediaStrip from '../../src/components/media/MediaStrip' ;

import { withLocale } from '../support/locale' ;

const PDF = { size : 2048 , type : 'application/pdf' } ;

const render = ( item , locale = mediaViewer.en ) => renderToStaticMarkup( withLocale( { components : { mediaViewer : locale } } , <MediaStrip item={ item } /> ) ) ;

describe( 'MediaStrip' , () =>
{
    test( 'the pages of a PDF, between its type and its size, one or several' , () =>
    {
        expect( render( { ...PDF , pages : 4 } ) ).toMatch( /PDF · 4 pages · 2/ ) ;
        expect( render( { ...PDF , pages : 1 } ) ).toMatch( /PDF · 1 page · 2/ ) ;
        expect( render( { ...PDF , pages : 4 } , mediaViewer.fr ) ).toContain( '4 pages' ) ;
    } ) ;

    test( 'without texts, in English' , () =>
    {
        expect( render( { ...PDF , pages : 1 } , {} ) ).toContain( '1 page ·' ) ;
        expect( render( { ...PDF , pages : 4 } , {} ) ).toContain( '4 pages ·' ) ;
    } ) ;

    test( 'a count that is not known is not said, nor the one of another file' , () =>
    {
        expect( render( PDF ) ).not.toContain( 'page' ) ;
        expect( render( { ...PDF , pages : 0 } ) ).not.toContain( 'page' ) ;
        expect( render( { pages : 4 , size : 2048 , type : 'text/plain' } ) ).not.toContain( 'page' ) ;
    } ) ;
} ) ;
