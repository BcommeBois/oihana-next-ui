import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import locale from '../../src/@locale' ;

import DisplayContext from '../../src/contexts/display/context' ;

import ActionsRevealDemo from '../../src/demo/buttons/ActionsRevealDemo' ;

import TextSizeDemo from '../../src/demo/display/TextSizeDemo' ;

import { withLocale } from '../support/locale' ;

const display = { levels : [ 100 , 150 ] , reset : () => {} , scale : 1.5 , setText : () => {} , text : 150 } ;

const draw = ( element , lang ) => renderToStaticMarkup( withLocale( locale[ lang ] ?? locale , <DisplayContext value={ display }>{ element }</DisplayContext> ) ) ;

describe( 'the size of the texts in the lab' , () =>
{
    test( 'every button of the folded actions has a name' , () =>
    {
        const buttons = draw( <ActionsRevealDemo /> , 'fr' ).match( /<button[^>]*>/g ) ;

        expect( buttons.length ).toBeGreaterThan( 8 ) ;
        expect( buttons.filter( tag => !/aria-label="[^"]+"/.test( tag ) ) ).toEqual( [] ) ;
    } ) ;

    test( 'the page shows the size chosen' , () =>
    {
        const html = draw( <TextSizeDemo /> , 'fr' ) ;

        expect( html.match( /aria-pressed="true"[^>]*>[^<]*/g ) ).toHaveLength( 1 ) ;
        expect( html ).toMatch( /aria-pressed="true"[^>]*>150/ ) ;
    } ) ;
} ) ;
