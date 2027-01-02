import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import TextSizeDropDown from '../../src/components/dropDowns/TextSizeDropDown' ;

import ConfigContext  from '../../src/contexts/config/context' ;
import DisplayContext from '../../src/contexts/display/context' ;

import Navbar from '../../src/display/ui/Navbar' ;

import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;

const LOCALE = { components : { dropdowns : { textSize : { display : 'Affichage' , title : 'Taille des textes' } } , settings : { byDevice : 'Demandé par l’appareil' , font : 'Police plus lisible' , motion : 'Moins d’animations' , spacing : 'Texte aéré' } } } ;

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

        const list   = hook.current.props.children( { close : () => chosen.push( 'closed' ) } ) ;

        for ( const key of [ '100' , '150' ] )
        {
            findElement( findElement( list , element => element.key === key ) , ( { type } ) => type === 'button' ).props.onClick() ;
        }

        expect( chosen ).toEqual( [ 100 , 'closed' , 150 , 'closed' ] ) ;
    } ) ;

    test( 'less motion is a switch under the sizes, and leaves the list open' , () =>
    {
        const calls = [] ;
        const value = { ...display , canCalm : true , isCalm : false , isCalmByDevice : false , setCalm : next => calls.push( next ) } ;

        expect( draw( <TextSizeDropDown /> , { value } ) ).toContain( 'aria-label="Affichage"' ) ;

        const html = draw( <Rows /> , { value } ) ;

        expect( html.indexOf( 'Moins d’animations' ) ).toBeGreaterThan( html.indexOf( '150' ) ) ;
        expect( html ).toMatch( /<input(?=[^>]*type="checkbox")(?![^>]*checked="")(?![^>]*disabled="")/ ) ;
        expect( html ).not.toContain( 'Demandé par l’appareil' ) ;

        const hook = runHook( () => TextSizeDropDown( {} ) , new Map( [ [ DisplayContext , value ] ] ) ) ;

        findElement( hook.current.props.children( { close : () => calls.push( 'closed' ) } ) , ( { type } ) => type === 'input' ).props.onChange( { target : { checked : true } } ) ;

        expect( calls ).toEqual( [ true ] ) ;
    } ) ;

    test( 'the switches come in order, each one when it is offered' , () =>
    {
        const calls = [] ;
        const set   = name => next => calls.push( [ name , next ] ) ;
        const value = { ...display , canCalm : true , canChangeFont : true , canSpace : true , isReadable : true , setCalm : set( 'calm' ) , setReadable : set( 'font' ) , setSpaced : set( 'space' ) } ;
        const names = [ 'Texte aéré' , 'Police plus lisible' , 'Moins d’animations' ] ;
        const html  = draw( <Rows /> , { value } ) ;

        const places = names.map( name => html.indexOf( name ) ) ;

        expect( places ).not.toContain( -1 ) ;
        expect( places ).toEqual( [ ...places ].sort( ( a , b ) => a - b ) ) ;
        expect( html.match( /checked=""/g ) ).toHaveLength( 1 ) ;
        expect( html.match( /border-t/g ) ).toHaveLength( 1 ) ;

        const list = runHook( () => TextSizeDropDown( {} ) , new Map( [ [ DisplayContext , value ] ] ) ).current.props.children( { close : () => {} } ) ;

        for ( const key of [ 'spacing' , 'font' , 'motion' ] )
        {
            findElement( findElement( list , element => element.key === key ) , ( { type } ) => type === 'input' ).props.onChange( { target : { checked : true } } ) ;
        }

        expect( calls ).toEqual( [ [ 'space' , true ] , [ 'font' , true ] , [ 'calm' , true ] ] ) ;
        expect( draw( <Rows /> , { value : { ...value , canChangeFont : false } } ) ).not.toContain( 'Police plus lisible' ) ;
    } ) ;

    test( 'asked for by the device, it is on and cannot be changed' , () =>
    {
        const html = draw( <Rows /> , { value : { ...display , canCalm : true , isCalm : true , isCalmByDevice : true , levels : [ 100 ] } } ) ;

        expect( html ).toMatch( /<input(?=[^>]*checked="")(?=[^>]*disabled="")/ ) ;
        expect( html ).toContain( 'Demandé par l’appareil' ) ;
        expect( html ).not.toContain( '<button' ) ;
    } ) ;

    test( 'is in the bar only when asked for' , () =>
    {
        const bar = controls => draw( <ConfigContext value={ { config : {} } }><Navbar controls={ { fullscreen : false , lang : false , ...controls } } /></ConfigContext> ) ;

        expect( bar() ).not.toContain( 'Taille des textes' ) ;
        expect( bar( { text : true } ) ).toContain( 'Taille des textes' ) ;
    } ) ;
} ) ;
