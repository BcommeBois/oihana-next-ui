import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LangDropDown from '../../src/components/dropDowns/LangDropDown' ;
import Tooltip      from '../../src/components/Tooltip' ;

import LangContext from '../../src/contexts/lang/context' ;

import { findElement , runHook } from '../support/hook' ;

const kept = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;

const render = languages => renderToStaticMarkup(
    <LangContext value={ { lang : 'fr' , languages , setLang : () => {} } }><LangDropDown /></LangContext> ) ;

describe( 'LangDropDown' , () =>
{
    let listeners ;

    beforeEach( () =>
    {
        listeners = {} ;

        Object.defineProperty( globalThis , 'document' ,
        {
            configurable : true ,
            value :
            {
                activeElement       : 'a language' ,
                addEventListener    : ( type , run ) => { listeners[ type ] = run ; } ,
                removeEventListener : type => { delete listeners[ type ] ; } ,
            } ,
        } ) ;
    } ) ;

    afterEach( () =>
    {
        delete globalThis.document ;
        if ( kept ) { Object.defineProperty( globalThis , 'document' , kept ) ; }
    } ) ;

    test( 'is opened by a real button, that says its language' , () =>
    {
        const html = render( [ 'fr' , 'en' ] ) ;

        expect( html ).toMatch( /<button aria-expanded="false" aria-label="français"[^>]*type="button"/ ) ;
        expect( html ).not.toContain( 'disabled=""' ) ;
        expect( render( [ 'fr' ] ) ).toContain( 'disabled=""' ) ;
    } ) ;

    test( 'gives the focus back to its button, not to a click elsewhere' , () =>
    {
        const chosen = [] ;

        let focused = 0 ;

        const context = { lang : 'fr' , languages : [ 'fr' , 'en' ] , setLang : code => chosen.push( code ) } ;
        const hook    = runHook( () => LangDropDown( {} ) , new Map( [ [ LangContext , context ] ] ) ) ;

        const tree    = () => hook.current ;
        const trigger = () => findElement( tree() , ( { props } ) => props[ 'aria-expanded' ] !== undefined ) ;
        const row     = code => findElement( tree() , ( { props , type } ) => type === 'button' && props.lang === code ) ;

        tree().props.ref.current =
        {
            contains      : () => false ,
            querySelector : selector => selector === '.dropdown-content'
                ? { contains : node => node === 'a language' }
                : { focus : () => { focused++ ; } } ,
        } ;

        const tooltip = () => findElement( tree() , ( { type } ) => type === Tooltip ).props ;

        expect( [ tooltip().show , tooltip().tip ] ).toEqual( [ true , 'français' ] ) ;
        trigger().props.onClick() ;
        expect( trigger().props[ 'aria-expanded' ] ).toBe( true ) ;

        // The tooltip stays around the button : taken away, it would draw another one.
        expect( [ tooltip().show , tooltip().tip ] ).toEqual( [ true , undefined ] ) ;
        expect( row( 'fr' ).props[ 'aria-current' ] ).toBe( 'true' ) ;

        row( 'en' ).props.onClick() ;
        expect( chosen ).toEqual( [ 'en' ] ) ;
        expect( trigger().props[ 'aria-expanded' ] ).toBe( false ) ;
        expect( focused ).toBe( 1 ) ;

        trigger().props.onClick() ;
        listeners.keydown( { key : 'Escape' } ) ;
        expect( focused ).toBe( 2 ) ;

        trigger().props.onClick() ;
        document.activeElement = 'the page' ;
        listeners.click( { target : 'the page' } ) ;
        expect( trigger().props[ 'aria-expanded' ] ).toBe( false ) ;
        expect( focused ).toBe( 2 ) ;
    } ) ;
} ) ;
