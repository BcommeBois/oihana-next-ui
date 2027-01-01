import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ActionsReveal from '../../src/components/buttons/ActionsReveal' ;
import BottomSheet   from '../../src/components/modals/BottomSheet' ;
import SettingsPanel from '../../src/components/settings/SettingsPanel' ;

import SettingsContext from '../../src/components/settings/context' ;

import ConfigContext from '../../src/contexts/config/context' ;
import LocaleContext from '../../src/contexts/locale/context' ;

import Navbar         from '../../src/display/ui/Navbar' ;
import NavbarSettings from '../../src/display/ui/NavbarSettings' ;

import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;

const LOCALE = { components : { buttons : { settings : { title : 'Réglages' } } } } ;

/** The texts, for a component run without a page. */
const TEXTS = { getLocale : ( path , fallback ) => path?.split( '.' ).reduce( ( branch , key ) => branch?.[ key ] , LOCALE ) ?? fallback } ;

const CONTROLS = { fullscreen : false , lang : false } ;

const draw = ( element , locale = LOCALE ) => renderToStaticMarkup( withLocale( locale , element ) ) ;

const bar = ( props , locale ) => draw( <ConfigContext value={ { config : {} } }><Navbar controls={ CONTROLS } { ...props } /></ConfigContext> , locale ) ;

const PANEL = <em>panel</em> ;

const THEME = 'type="checkbox"' ;

describe( 'Navbar , the settings of a small screen' , () =>
{
    test( 'there is no sheet unless it is asked for' , () =>
    {
        expect( bar( { folded : [ 'theme' ] } ) ).not.toContain( 'aria-haspopup="dialog"' ) ;
        expect( bar( { folded : [ 'theme' ] } ) ).not.toContain( 'sm:contents' ) ;
    } ) ;

    test( 'its button is there under `sm`, in place of the controls' , () =>
    {
        const html = bar( { settings : PANEL } ) ;

        const [ controls , button ] = [ html.indexOf( 'hidden sm:contents' ) , html.indexOf( 'aria-haspopup="dialog"' ) ] ;

        expect( controls ).toBeGreaterThan( -1 ) ;
        expect( html.indexOf( THEME ) ).toBeGreaterThan( controls ) ;
        expect( html.indexOf( THEME ) ).toBeLessThan( button ) ;
        expect( html ).toMatch( /<button(?=[^>]*aria-haspopup="dialog")(?=[^>]*aria-label="Réglages")(?=[^>]*sm:hidden)/ ) ;
        expect( html ).not.toContain( '<dialog' ) ;

        expect( bar( { settings : PANEL } , {} ) ).toContain( 'aria-label="Settings"' ) ;
    } ) ;

    test( 'the search and what the application adds stay in the bar' , () =>
    {
        const html = bar( { onSearch : () => {} , right : <i>mine</i> , settings : PANEL } , { ...LOCALE , components : { ...LOCALE.components , navigationSearch : { open : 'Chercher' } } } ) ;

        const controls = html.indexOf( 'hidden sm:contents' ) ;

        expect( html.slice( 0 , controls ).match( /<button/g ) ).toHaveLength( 1 ) ;
        expect( html.indexOf( 'mine' ) ).toBeGreaterThan( html.indexOf( 'aria-haspopup="dialog"' ) ) ;
    } ) ;
} ) ;

describe( 'Navbar , from one view to the other' , () =>
{
    const before = globalThis.window ;

    const screen = { listeners : new Set() , matches : false } ;

    beforeEach( () =>
    {
        screen.matches = false ;

        globalThis.window = { matchMedia : query =>
        ( {
            addEventListener    : ( _ , run ) => screen.listeners.add( run ) ,
            removeEventListener : ( _ , run ) => screen.listeners.delete( run ) ,
            get matches() { return query === '(min-width: 40rem)' && screen.matches ; } ,
        } ) } ;
    } ) ;

    afterEach( () =>
    {
        screen.listeners.clear() ;

        if ( before === undefined )
        {
            delete globalThis.window ;
        }
        else
        {
            globalThis.window = before ;
        }
    } ) ;

    const mount = props =>
    {
        const contexts = new Map( [ [ ConfigContext , { config : {} } ] , [ LocaleContext , TEXTS ] ] ) ;

        const hook = runHook( () => Navbar( { controls : CONTROLS , folded : [ 'theme' ] , settings : PANEL , ...props } ) , contexts ) ;

        const part = type => findElement( hook.current , element => element.type === type )?.props ;

        return {
            fold   : () => part( ActionsReveal ) ,
            resize : wide =>
            {
                screen.matches = wide ;
                screen.listeners.forEach( run => { run() ; } ) ;
            } ,
            sheet  : () => part( NavbarSettings ) ,
            views  : () => [ part( ActionsReveal )?.open , part( NavbarSettings )?.open ] ,
        } ;
    } ;

    test( 'what is open follows the width, both ways' , () =>
    {
        const { fold , resize , sheet , views } = mount() ;

        expect( views() ).toEqual( [ false , false ] ) ;

        sheet().onOpenChange( true ) ;
        expect( views() ).toEqual( [ false , true ] ) ;

        resize( true ) ;
        expect( views() ).toEqual( [ true , false ] ) ;

        resize( false ) ;
        expect( views() ).toEqual( [ false , true ] ) ;

        resize( true ) ;
        fold().onOpenChange( false ) ;
        resize( false ) ;
        expect( views() ).toEqual( [ false , false ] ) ;
    } ) ;

    test( 'with nothing folded, the sheet does not come back later' , () =>
    {
        for ( const props of [ { folded : [] } , { controls : { ...CONTROLS , settings : false } } ] )
        {
            const { resize , sheet } = mount( props ) ;

            sheet().onOpenChange( true ) ;
            expect( sheet().open ).toBe( true ) ;

            resize( true ) ;
            resize( false ) ;
            expect( sheet().open ).toBe( false ) ;
        }
    } ) ;

    test( 'the application may hold the state of both' , () =>
    {
        const asked = [] ;

        const { resize , sheet , views } = mount( { foldedOpen : true , onFoldedOpenChange : next => asked.push( next ) } ) ;

        expect( views() ).toEqual( [ false , true ] ) ;

        resize( true ) ;
        expect( views() ).toEqual( [ true , false ] ) ;

        sheet().onOpenChange( false ) ;
        expect( [ asked , views() ] ).toEqual( [ [ false ] , [ true , false ] ] ) ;
    } ) ;
} ) ;

describe( 'NavbarSettings' , () =>
{
    const contexts = new Map( [ [ LocaleContext , TEXTS ] ] ) ;

    test( 'the sheet slides in when it is asked for, and is there at once when it takes over from the bar' , () =>
    {
        let open = true ;

        const over = runHook( () => NavbarSettings( { children : PANEL , onOpenChange : () => {} , open } ) , contexts ) ;

        expect( findElement( over.current , ( { type } ) => type === BottomSheet ).props.animate ).toBe( false ) ;

        open = false ;

        const asked = runHook( () => NavbarSettings( { children : PANEL , onOpenChange : next => { open = next ; } , open } ) , contexts ) ;

        // The state of the owner is set with the press, and read by the draw after it.
        const press = findElement( asked.current , ( { props } ) => props[ 'aria-haspopup' ] === 'dialog' ).props.onClick ;

        open = true ;
        press() ;

        expect( findElement( asked.current , ( { type } ) => type === BottomSheet ).props.animate ).toBe( true ) ;
    } ) ;

    test( 'gives the panel its title and its way out' , () =>
    {
        const asked = [] ;
        const hook  = runHook( () => NavbarSettings( { children : PANEL , onOpenChange : next => asked.push( next ) , open : true } ) , contexts ) ;

        const { onClose , title } = findElement( hook.current , ( { type } ) => type === SettingsContext ).props.value ;

        onClose() ;

        expect( [ title , asked ] ).toEqual( [ 'Réglages' , [ false ] ] ) ;
    } ) ;

    test( 'a panel takes them, unless it has its own' , () =>
    {
        const given = { onClose : () => {} } ;
        const own   = () => {} ;

        const closeOf = props =>
        {
            const hook = runHook( () => SettingsPanel( { children : PANEL , ...props } ) , new Map( [ [ SettingsContext , given ] ] ) ) ;

            return hook.current.props.value.onClose ;
        } ;

        expect( [ closeOf() , closeOf( { onClose : own } ) ] ).toEqual( [ given.onClose , own ] ) ;

        const titled = props => draw( <SettingsContext value={ { title : 'Réglages' } }><SettingsPanel { ...props }>{ PANEL }</SettingsPanel></SettingsContext> ) ;

        expect( titled() ).toMatch( /<h2[^>]*>Réglages<\/h2>/ ) ;
        expect( titled( { title : 'Mine' } ) ).toMatch( /<h2[^>]*>Mine<\/h2>/ ) ;
        expect( titled( { title : false } ) ).not.toContain( '<h2' ) ;
    } ) ;
} ) ;
