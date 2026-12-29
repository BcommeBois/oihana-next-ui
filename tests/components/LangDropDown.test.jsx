import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LangDropDown from '../../src/components/dropDowns/LangDropDown' ;
import Tooltip      from '../../src/components/Tooltip' ;

import LangContext from '../../src/contexts/lang/context' ;

import { boxOf , button , ROW , stand } from '../support/focus' ;
import { findElement , runHook }        from '../support/hook' ;

const render = languages => renderToStaticMarkup(
    <LangContext value={ { lang : 'fr' , languages , setLang : () => {} } }><LangDropDown /></LangContext> ) ;

describe( 'LangDropDown' , () =>
{
    let page ;

    beforeEach( () => { page = stand() ; } ) ;
    afterEach( () => page.leave() ) ;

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

        const context = { lang : 'fr' , languages : [ 'fr' , 'en' ] , setLang : code => chosen.push( code ) } ;
        const hook    = runHook( () => LangDropDown( {} ) , new Map( [ [ LangContext , context ] ] ) ) ;

        const tree    = () => hook.current ;
        const trigger = () => findElement( tree() , ( { props } ) => props[ 'aria-expanded' ] !== undefined ) ;
        const row     = code => findElement( tree() , ( { props , type } ) => type === 'button' && props.lang === code ) ;

        const isOpen = () => trigger().props[ 'aria-expanded' ] ;

        page.watch( isOpen ) ;
        tree().props.ref.current = boxOf( isOpen ) ;

        const open = () =>
        {
            trigger().props.onClick() ;
            document.activeElement = ROW ;
        } ;

        const tooltip = () => findElement( tree() , ( { type } ) => type === Tooltip ).props ;

        expect( [ tooltip().show , tooltip().tip ] ).toEqual( [ true , 'français' ] ) ;
        trigger().props.onClick() ;
        expect( trigger().props[ 'aria-expanded' ] ).toBe( true ) ;

        // The tooltip stays around the button : taken away, it would draw another one.
        expect( [ tooltip().show , tooltip().tip ] ).toEqual( [ true , undefined ] ) ;
        expect( row( 'fr' ).props[ 'aria-current' ] ).toBe( 'true' ) ;

        document.activeElement = ROW ;
        row( 'en' ).props.onClick() ;
        expect( chosen ).toEqual( [ 'en' ] ) ;
        expect( [ isOpen() , document.activeElement ] ).toEqual( [ false , button ] ) ;

        open() ;
        page.listeners.keydown( { key : 'Escape' } ) ;
        expect( [ isOpen() , document.activeElement ] ).toEqual( [ false , button ] ) ;

        open() ;
        document.activeElement = page.page ;
        page.listeners.click( { target : page.page } ) ;
        expect( [ isOpen() , document.activeElement ] ).toEqual( [ false , page.page ] ) ;
    } ) ;
} ) ;
