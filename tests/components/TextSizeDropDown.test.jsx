import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import TextSizeDropDown from '../../src/components/dropDowns/TextSizeDropDown' ;

import ConfigContext  from '../../src/contexts/config/context' ;
import DisplayContext from '../../src/contexts/display/context' ;

import Navbar from '../../src/display/ui/Navbar' ;

import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;

const LOCALE = { components : { dropdowns : { textSize : { title : 'Taille des textes' } } } } ;

const display = { levels : [ 100 , 150 ] , reset : () => {} , scale : 1.5 , setText : () => {} , text : 150 } ;

const draw = ( element , { locale = LOCALE , value = display } = {} ) => renderToStaticMarkup( withLocale( locale , value ? <DisplayContext value={ value }>{ element }</DisplayContext> : element ) ) ;

/** The list, as the dropdown draws it. */
const Rows = () => <ul>{ TextSizeDropDown( {} ).props.children( { close : () => {} } ) }</ul> ;

describe( 'TextSizeDropDown' , () =>
{
    test( 'is opened by a button that has a name' , () =>
    {
        expect( draw( <TextSizeDropDown /> ) ).toMatch( /<button aria-expanded="false" aria-label="Taille des textes"[^>]*type="button"/ ) ;
        expect( draw( <TextSizeDropDown /> , { locale : {} } ) ).toContain( 'aria-label="Size of the texts"' ) ;
    } ) ;

    test( 'without sizes to choose from, there is nothing' , () =>
    {
        expect( draw( <TextSizeDropDown /> , { value : null } ) ).toBe( '' ) ;
    } ) ;

    test( 'the size in use is pressed' , () =>
    {
        const html = draw( <Rows /> ) ;

        expect( html.match( /aria-pressed="(true|false)"/g ) ).toHaveLength( 2 ) ;
        expect( html ).toMatch( /aria-pressed="true"[^>]*><span class="grow">150/ ) ;
    } ) ;

    test( 'a size is given to the page, and closes the list' , () =>
    {
        const chosen = [] ;
        const hook   = runHook( () => TextSizeDropDown( {} ) , new Map( [ [ DisplayContext , { ...display , setText : value => chosen.push( value ) } ] ] ) ) ;

        for ( const row of hook.current.props.children( { close : () => chosen.push( 'closed' ) } ) )
        {
            findElement( row , ( { type } ) => type === 'button' ).props.onClick() ;
        }

        expect( chosen ).toEqual( [ 100 , 'closed' , 150 , 'closed' ] ) ;
    } ) ;

    test( 'is in the bar only when asked for' , () =>
    {
        const bar = controls => draw( <ConfigContext value={ { config : {} } }><Navbar controls={ { fullscreen : false , lang : false , ...controls } } /></ConfigContext> ) ;

        expect( bar() ).not.toContain( 'Taille des textes' ) ;
        expect( bar( { text : true } ) ).toContain( 'Taille des textes' ) ;
    } ) ;
} ) ;
