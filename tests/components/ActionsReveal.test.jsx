import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ActionsReveal from '../../src/components/buttons/ActionsReveal' ;

import ConfigContext from '../../src/contexts/config/context' ;

import Navbar from '../../src/display/ui/Navbar' ;

import { button , stand }        from '../support/focus' ;
import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;

const LOCALE = { components : { buttons : { actions : { title : 'Autres actions' } , settings : { title : 'Réglages' } } } } ;

const draw = ( element , locale = LOCALE ) => renderToStaticMarkup( withLocale( locale , element ) ) ;

describe( 'ActionsReveal' , () =>
{
    let page ;

    beforeEach( () => { page = stand() ; } ) ;
    afterEach( () => page.leave() ) ;

    const mount = props =>
    {
        const hook = runHook( () => ActionsReveal( { children : <b /> , ...props } ) ) ;

        const inside = {} ;
        const box    = { contains : node => node === inside , list : null , querySelector : () => box.list } ;

        const toggle = () => findElement( hook.current , ( { props } ) => props[ 'aria-expanded' ] !== undefined ) ;

        hook.current.props.ref.current = box ;
        toggle().props.ref.current     = button ;

        return {
            box ,
            inside ,
            pressEscape : ( event = {} ) => page.listeners.keydown?.( { key : 'Escape' , ...event } ) ,
            isOpen : () => toggle().props[ 'aria-expanded' ] ,
            press  : () => toggle().props.onClick() ,
        } ;
    } ;

    test( 'its button has a name, and says what it unfolds' , () =>
    {
        const html = draw( <ActionsReveal><b /></ActionsReveal> ) ;

        const id = html.match( /aria-controls="([^"]+)"/ )[ 1 ] ;

        expect( html ).toContain( 'aria-label="Autres actions"' ) ;
        expect( html ).toContain( `id="${ id }"` ) ;

        expect( draw( <ActionsReveal /> , {} ) ).toContain( 'aria-label="More actions"' ) ;
        expect( draw( <ActionsReveal label="Outils" /> ) ).toContain( 'aria-label="Outils"' ) ;
    } ) ;

    test( 'folded, the others are out of reach' , () =>
    {
        expect( draw( <ActionsReveal><b /></ActionsReveal> ) ).toMatch( /aria-expanded="false".*inert=""/ ) ;
        expect( draw( <ActionsReveal defaultOpen><b /></ActionsReveal> ) ).toMatch( /aria-expanded="true"/ ) ;
        expect( draw( <ActionsReveal defaultOpen><b /></ActionsReveal> ) ).not.toContain( 'inert' ) ;
    } ) ;

    test( 'open, it cuts nothing' , () =>
    {
        expect( draw( <ActionsReveal><b /></ActionsReveal> ) ).toContain( 'overflow-hidden' ) ;
        expect( draw( <ActionsReveal defaultOpen><b /></ActionsReveal> ) ).not.toContain( 'overflow-hidden' ) ;
    } ) ;

    test( 'a press unfolds, another folds' , () =>
    {
        const { isOpen , press } = mount() ;

        press() ;
        expect( isOpen() ).toBe( true ) ;

        press() ;
        expect( isOpen() ).toBe( false ) ;
    } ) ;

    test( 'its owner may hold its state' , () =>
    {
        const asked = [] ;

        const { isOpen , press , pressEscape } = mount( { onOpenChange : next => asked.push( next ) , open : true } ) ;

        press() ;
        pressEscape() ;

        expect( [ asked , isOpen() ] ).toEqual( [ [ false , false ] , true ] ) ;

        const free = mount( { onOpenChange : next => asked.push( next ) } ) ;

        free.press() ;
        expect( [ asked.at( -1 ) , free.isOpen() ] ).toEqual( [ true , true ] ) ;
    } ) ;

    test( 'Escape folds, and gives the focus back to the button' , () =>
    {
        const { pressEscape , inside , isOpen } = mount( { defaultOpen : true } ) ;

        document.activeElement = inside ;

        pressEscape( { key : 'a' } ) ;
        expect( isOpen() ).toBe( true ) ;

        pressEscape() ;
        expect( [ isOpen() , document.activeElement ] ).toEqual( [ false , button ] ) ;
        expect( page.listeners.keydown ).toBeUndefined() ;
    } ) ;

    test( 'Escape leaves it open for a list of its own, or for a dialog elsewhere' , () =>
    {
        const { box , pressEscape , inside , isOpen } = mount( { defaultOpen : true } ) ;

        document.activeElement = inside ;
        box.list = {} ;
        pressEscape() ;
        expect( isOpen() ).toBe( true ) ;

        box.list = null ;
        document.activeElement = { elsewhere : true } ;
        pressEscape() ;
        expect( isOpen() ).toBe( true ) ;
    } ) ;
} ) ;

describe( 'Navbar , the folded controls' , () =>
{
    const bar = props => draw( <ConfigContext value={ { config : {} } }><Navbar controls={ { fullscreen : false , lang : false } } { ...props } /></ConfigContext> ) ;

    const THEME = 'type="checkbox"' ;

    test( 'there is no settings button unless something is folded' , () =>
    {
        expect( bar() ).not.toContain( 'Réglages' ) ;
        expect( bar( { folded : [ 'lang' ] } ) ).not.toContain( 'Réglages' ) ;
    } ) ;

    test( 'a folded control is drawn once, behind the button' , () =>
    {
        const html = bar( { folded : [ 'theme' ] } ) ;

        expect( html.split( THEME ) ).toHaveLength( 2 ) ;
        expect( html.indexOf( THEME ) ).toBeGreaterThan( html.indexOf( 'Réglages' ) ) ;
        expect( bar().split( THEME ) ).toHaveLength( 2 ) ;
    } ) ;

    test( '`foldedOpen` decides whether they are out' , () =>
    {
        expect( bar( { folded : [ 'theme' ] , foldedOpen : true } ) ).toContain( 'aria-expanded="true"' ) ;
        expect( bar( { folded : [ 'theme' ] , foldedOpen : false } ) ).toContain( 'aria-expanded="false"' ) ;
    } ) ;

    test( '`controls.settings` places or takes away the button, and what it unfolds' , () =>
    {
        expect( bar( { controls : { fullscreen : false , lang : false , settings : 'hidden sm:inline-flex' } , folded : [ 'theme' ] } ) ).toMatch( /<span class="hidden sm:inline-flex"><div[^>]*flex-row-reverse/ ) ;

        const html = bar( { controls : { fullscreen : false , lang : false , settings : false } , folded : [ 'theme' ] } ) ;

        expect( html ).not.toContain( 'Réglages' ) ;
        expect( html ).not.toContain( THEME ) ;
    } ) ;
} ) ;
