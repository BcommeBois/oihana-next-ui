import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Dropdown      from '../../src/components/dropDowns/Dropdown' ;
import ThemeDropDown from '../../src/components/dropDowns/ThemeDropDown' ;

import ConfigContext from '../../src/contexts/config/context' ;
import ThemesContext from '../../src/contexts/themes/context' ;

import Navbar from '../../src/display/ui/Navbar' ;

import { boxOf , button , ROW , stand } from '../support/focus' ;
import { findElement , runHook }        from '../support/hook' ;
import { withLocale }                   from '../support/locale' ;

const LABELS = { dark : 'Sombre' , light : 'Clair' , system : 'Comme l’appareil' , title : 'Thème' } ;

const LOCALE = { components : { dropdowns : { theme : LABELS } } } ;

const themes = theme => ( { isDark : theme === 'dark' , setTheme : () => {} , theme , toggleIsDark : () => {} } ) ;

const draw = ( element , { locale = LOCALE , theme = 'system' } = {} ) =>
    renderToStaticMarkup( withLocale( locale , <ThemesContext value={ themes( theme ) }>{ element }</ThemesContext> ) ) ;

/** The list, as the dropdown draws it. */
const Rows = () => <ul>{ ThemeDropDown( {} ).props.children( { close : () => {} } ) }</ul> ;

const list = ( theme , options ) => draw( <Rows /> , { ...options , theme } ) ;

describe( 'ThemeDropDown' , () =>
{
    let page ;

    beforeEach( () => { page = stand() ; } ) ;
    afterEach( () => page.leave() ) ;

    test( 'is opened by a real button, that has a name' , () =>
    {
        expect( draw( <ThemeDropDown /> ) ).toMatch( /<button aria-expanded="false" aria-label="Thème"[^>]*type="button"/ ) ;
        expect( draw( <ThemeDropDown /> , { locale : {} } ) ).toContain( 'aria-label="Theme"' ) ;
    } ) ;

    test( 'its button shows what is chosen' , () =>
    {
        const icons = [ 'system' , 'light' , 'dark' ].map( theme => draw( <ThemeDropDown /> , { theme } ).match( /<svg.*<\/svg>/ )[ 0 ] ) ;

        expect( new Set( icons ).size ).toBe( 3 ) ;
    } ) ;

    test( 'three choices, one of them pressed' , () =>
    {
        for ( const [ theme , name ] of [ [ 'system' , 'Comme l’appareil' ] , [ 'light' , 'Clair' ] , [ 'dark' , 'Sombre' ] ] )
        {
            const html = list( theme ) ;

            expect( html.match( /aria-pressed="(true|false)"/g ) ).toHaveLength( 3 ) ;
            expect( html.match( /aria-pressed="true"(?:(?!<\/button>).)*<span class="grow">([^<]+)/ )[ 1 ] ).toBe( name ) ;
        }

        expect( list( 'light' , { locale : {} } ) ).toContain( 'Like the device' ) ;
    } ) ;

    test( 'a choice is given to the page, and closes the list' , () =>
    {
        const chosen  = [] ;
        const context = { ...themes( 'light' ) , setTheme : value => chosen.push( value ) } ;

        const hook = runHook( () => ThemeDropDown( {} ) , new Map( [ [ ThemesContext , context ] ] ) ) ;
        const rows = hook.current.props.children( { close : () => chosen.push( 'closed' ) } ) ;

        for ( const row of rows )
        {
            findElement( row , ( { type } ) => type === 'button' ).props.onClick() ;
        }

        expect( chosen ).toEqual( [ 'system' , 'closed' , 'light' , 'closed' , 'dark' , 'closed' ] ) ;
    } ) ;

    test( 'gives the focus back to its button' , () =>
    {
        const { trigger , children } = runHook( () => ThemeDropDown( {} ) , new Map( [ [ ThemesContext , themes( 'light' ) ] ] ) ).current.props ;

        const hook = runHook( () => Dropdown( { children , trigger } ) ) ;

        const isOpen = () => findElement( hook.current , ( { props } ) => props[ 'aria-expanded' ] !== undefined ).props[ 'aria-expanded' ] ;

        page.watch( isOpen ) ;
        hook.current.props.ref.current = boxOf( isOpen ) ;

        findElement( hook.current , ( { props } ) => props[ 'aria-expanded' ] !== undefined ).props.onClick() ;
        expect( isOpen() ).toBe( true ) ;

        document.activeElement = ROW ;
        findElement( hook.current , ( { props } ) => props[ 'aria-pressed' ] === false ).props.onClick() ;

        expect( [ isOpen() , document.activeElement ] ).toEqual( [ false , button ] ) ;
    } ) ;
} ) ;

describe( 'Navbar , the theme' , () =>
{
    const bar = props => draw( <ConfigContext value={ { config : {} } }><Navbar controls={ { fullscreen : false , lang : false } } { ...props } /></ConfigContext> ) ;

    test( 'is the button, unless the menu is asked for' , () =>
    {
        expect( bar() ).toContain( 'type="checkbox"' ) ;
        expect( bar() ).not.toContain( 'aria-expanded' ) ;

        expect( bar( { themeMenu : true } ) ).toContain( 'aria-expanded="false" aria-label="Thème"' ) ;
        expect( bar( { themeMenu : true } ) ).not.toContain( 'type="checkbox"' ) ;
    } ) ;

    test( 'both are hidden the same way' , () =>
    {
        const controls = { fullscreen : false , lang : false , theme : 'hidden sm:inline-flex' } ;

        expect( bar( { controls , themeMenu : true } ) ).toMatch( /<span class="hidden sm:inline-flex"><div[^>]*dropdown/ ) ;
        expect( bar( { controls : { ...controls , theme : false } , themeMenu : true } ) ).not.toContain( 'aria-expanded' ) ;
    } ) ;
} ) ;
