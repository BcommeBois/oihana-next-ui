import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FlagMenu from '../../src/components/menus/FlagMenu' ;

import LangContext from '../../src/contexts/lang/context' ;

const lang = { lang : 'fr' , languages : [ 'fr' , 'en' ] , setLang : () => {} } ;

const render = props => renderToStaticMarkup( <LangContext value={ lang }><FlagMenu lang="fr" { ...props } /></LangContext> ) ;

// The classes of the menu, then of the box that holds its flags.
const boxes = props => render( props ).match( /^<ul class="([^"]*)">.*?<div class="(flex(?! px-2)[^"]*)"/ ).slice( 1 ).map( classes => classes.split( ' ' ) ) ;

describe( 'FlagMenu' , () =>
{
    test( 'sets its flags in a row' , () =>
    {
        const [ menu , flags ] = boxes() ;

        expect( menu ).toContain( 'flex-row' ) ;
        expect( flags ).toEqual( [ 'flex' , 'items-start' , 'space-x-1' ] ) ;
    } ) ;

    test( 'sets its flags in a column' , () =>
    {
        for ( const classes of boxes( { orientation : 'vertical' } ) )
        {
            expect( classes ).toContain( 'flex-col' ) ;
            expect( classes ).not.toContain( 'flex-row' ) ;
        }
    } ) ;

    test( 'the label is after a row, and above a column' , () =>
    {
        const labelFirst = props =>
        {
            const html = render( props ) ;
            return html.indexOf( '>fr</div>' ) < html.indexOf( 'fi-fr' ) ;
        } ;

        expect( labelFirst() ).toBe( false ) ;
        expect( labelFirst( { orientation : 'vertical' } ) ).toBe( true ) ;
        expect( render( { orientation : 'vertical' , showLabel : false } ) ).not.toContain( '>fr</div>' ) ;
    } ) ;
} ) ;
