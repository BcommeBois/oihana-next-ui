import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FlagMenu from '../../src/components/menus/FlagMenu' ;

import LangContext from '../../src/contexts/lang/context' ;

import languageName from '../../src/helpers/i18n/languageName' ;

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
        expect( flags ).toEqual( [ 'flex' , 'flex-wrap' , 'items-start' , 'gap-y-1' , 'space-x-1' ] ) ;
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

    test( 'its flags are buttons, named in the language of the reader' , () =>
    {
        const buttons = render().match( /<button [^>]*>/g ) ;

        expect( buttons ).toHaveLength( 2 ) ;
        expect( buttons[ 0 ] ).toContain( 'aria-label="français" aria-pressed="true"' ) ;
        expect( buttons[ 1 ] ).toContain( 'aria-label="anglais" aria-pressed="false"' ) ;

        // In a form, a button without a type sends it.
        for ( const button of buttons )
        {
            expect( button ).toContain( 'type="button"' ) ;
            expect( button ).not.toContain( 'disabled=""' ) ;
        }

        expect( render( { disabled : true } ).match( /<button [^>]*disabled=""/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'a language that has no name keeps its code' , () =>
    {
        expect( languageName( 'en' ) ).toBe( 'English' ) ;
        expect( languageName( 'not a code' , 'fr' ) ).toBe( 'not a code' ) ;
        expect( render( { languages : [ 'not a code' ] } ) ).toContain( 'aria-label="not a code"' ) ;
    } ) ;
} ) ;
