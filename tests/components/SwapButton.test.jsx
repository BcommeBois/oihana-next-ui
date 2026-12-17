import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import SwapButton from '../../src/components/buttons/SwapButton' ;

import { withLocale } from '../support/locale' ;

/** The opening tag of the rendered element, attributes included. */
const openingTag = ( markup , tag ) => markup.match( new RegExp( `<${ tag }\\b[^>]*>` ) )?.[ 0 ] ?? '' ;

describe( 'SwapButton i18n' , () =>
{
    const bundle =
    {
        title : 'My App' ,
        theme : { title : 'Dark mode' } ,
    } ;

    test( 'without a path the root `title` never names the toggle' , () =>
    {
        const tag = openingTag( renderToStaticMarkup( withLocale( bundle , <SwapButton on="on" off="off" /> ) ) , 'input' ) ;
        expect( tag ).not.toContain( 'aria-label=' ) ;
    } ) ;

    test( 'with a path it is named from there' , () =>
    {
        const tag = openingTag( renderToStaticMarkup( withLocale( bundle , <SwapButton on="on" off="off" path="theme" /> ) ) , 'input' ) ;
        expect( tag ).toContain( 'aria-label="Dark mode"' ) ;
    } ) ;
} ) ;
