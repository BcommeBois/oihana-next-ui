import '../../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ApplicationContext from '../../../src/contexts/application/context' ;
import ConfigContext      from '../../../src/contexts/config/context' ;
import NavigationProvider from '../../../src/contexts/navigation/provider' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '../../../src/contexts/navigation/types' ;

import railSidebar from '../../../src/@locale/components/railSidebar' ;

import Dashboard        from '../../../src/display/ui/Dashboard' ;
import getSidebarScript from '../../../src/display/ui/getSidebarScript' ;
import findActiveTrail  from '../../../src/display/ui/rail/findActiveTrail' ;

import { DRAWER , OPEN , RAIL , TABLET , WIDE , resolveSidebarState , sidebarQueries } from '../../../src/display/ui/rail/sidebarState' ;

import { withLocale } from '../../support/locale' ;
import { withRoute }  from '../../support/route' ;

const Icon = () => <svg /> ;

const OwnLogo = ( { compact } ) => <i>{ compact ? 'S' : 'Studio' }</i> ;

const NAVIGATION =
[
    { id : 'home' , type : LINK , Icon , label : 'Home' , path : '/' } ,
    { id : 'help' , type : LINK , label : 'Help' , path : '/help' , badge : { label : '128' } } ,
    { type : DIVIDER } ,
    { id : 'settings' , type : TITLE , label : 'Settings' } ,
    {
        id    : 'admin' ,
        type  : COLLAPSE ,
        Icon  ,
        label : 'Administration' ,
        items :
        [
            { id : 'roles' , type : LINK , label : 'Roles' , path : '/roles' } ,
            { id : 'storage' , type : COLLAPSE , label : 'Storage' , items : [ { id : 'disks' , type : LINK , label : 'Disks' , path : '/disks' } ] } ,
        ] ,
    } ,
] ;

const NONE = { fullscreen : false , lang : false , theme : false } ;

const render = ( { address = '/disks' , bundle = {} , mode = 'auto' , ui , ...props } = {} ) => renderToStaticMarkup( withRoute( address , withLocale( { title : 'My application' , ...bundle } ,
    <ConfigContext value={ { config : { ui : { logo : { light : '/logo.svg' , compact : { light : '/small.svg' } } , sidebar : { navigation : { show : true } } , version : { version : '1.2.0' } , ...ui } } } }>
        <ApplicationContext value={ { showNavbar : true , showSidebar : true } }>
            <NavigationProvider defaultMode={ mode } defaultNavigation={ NAVIGATION }>
                <Dashboard navbarProps={ { controls : NONE } } rail { ...props }>Page</Dashboard>
            </NavigationProvider>
        </ApplicationContext>
    </ConfigContext> ) ) ) ;

/** The entry marked for the open menu, and the one for the icons. */
const marked = ( html , name ) => html.match( new RegExp( `<(?:a|button)[^>]*data-${ name }-mark="true"[^>]*>.*?</(?:a|button)>` ) )?.[ 0 ].replaceAll( /<[^>]*>/g , '' ) ;

describe( 'the menu that folds into icons' , () =>
{
    test( 'stays beside the page from a tablet up, and the button starts with the page' , () =>
    {
        const html = render() ;

        expect( html ).toContain( 'drawer md:drawer-open' ) ;
        expect( html ).toMatch( /btn-ghost md:hidden -ms-1" aria-label="Open sidebar"/ ) ;
        expect( render( { breakpoint : 'xl' } ) ).toContain( 'xl:drawer-open' ) ;
    } ) ;

    test( 'the two states are in one page : the open page, and the group of its icon' , () =>
    {
        const html = render() ;

        expect( marked( html , 'open' ) ).toBe( 'Disks' ) ;
        expect( marked( html , 'rail' ) ).toBe( 'Administration' ) ;
        expect( html ).toMatch( /<a [^>]*aria-current="page"[^>]*href="\/disks"/ ) ;
    } ) ;

    test( 'a closed group stands for the page it hides, and says so' , () =>
    {
        const html = render( { mode : 'closed' } ) ;

        expect( marked( html , 'open' ) ).toBe( 'Administration' ) ;
        expect( html ).toMatch( /<button[^>]*aria-current="true"/ ) ;
        expect( render() ).not.toContain( 'aria-current="true"' ) ;
    } ) ;

    test( 'the button that folds is named by what it does, with no state beside it' , () =>
    {
        const [ button ] = render().match( /<button[^>]*aria-label="Collapse menu"[^>]*>/ ) ;

        expect( button ).not.toContain( 'aria-expanded' ) ;
    } ) ;

    test( 'every name is there to be read, an entry with no icon has its letter' , () =>
    {
        const html = render() ;

        for ( const name of [ 'Home' , 'Help' , 'Administration' , 'Settings' , 'Roles' ] )
        {
            expect( html ).toContain( `>${ name }</span>` ) ;
        }

        expect( html ).toMatch( /<span aria-hidden="true"[^>]*>H<\/span>/ ) ;
        expect( html ).toContain( '>128</span>' ) ;
    } ) ;

    test( 'two logos, one link' , () =>
    {
        const html = render() ;

        expect( html ).toContain( 'src="/logo.svg"' ) ;
        expect( html ).toContain( 'src="/small.svg"' ) ;
        expect( html.match( /aria-label="Home page"/g ) ).toHaveLength( 1 ) ;

        const own = render( { rail : { Logo : OwnLogo } } ) ;

        expect( own ).toContain( '<i>Studio</i>' ) ;
        expect( own ).toContain( '<i>S</i>' ) ;
        expect( own ).not.toContain( 'logo.svg' ) ;
    } ) ;

    test( 'the version is a text, and a button when it does something' , () =>
    {
        expect( render() ).not.toMatch( /<button[^>]*aria-label="Version 1.2.0"/ ) ;
        expect( render( { rail : { onVersion : () => {} } } ) ).toMatch( /<button aria-label="Version 1.2.0"[^>]*>1.2.0<\/button>/ ) ;
    } ) ;

    test( 'the magnifying glass comes with the search' , () =>
    {
        expect( render() ).not.toContain( 'Find a page' ) ;
        expect( render( { search : { menu : true } } ) ).toMatch( /<button[^>]*aria-label="Find a page"/ ) ;
    } ) ;

    test( 'the config decides, and what it cannot hold comes from the props' , () =>
    {
        const html = render( { rail : { onVersion : () => {} } , ui : { dashboard : { rail : { toggle : 'edge' } } } } ) ;

        expect( html ).toContain( 'data-toggle="edge"' ) ;
        expect( html ).toMatch( /<button aria-label="Version 1.2.0"/ ) ;
    } ) ;

    test( 'its words come from the language' , () =>
    {
        expect( render( { bundle : { components : { railSidebar : railSidebar.fr } } } ) ).toContain( 'aria-label="Réduire le menu"' ) ;
        expect( Object.keys( railSidebar.fr ) ).toEqual( Object.keys( railSidebar.en ) ) ;
    } ) ;
} ) ;

test( 'the way to the open page' , () =>
{
    expect( findActiveTrail( NAVIGATION , '/disks' ).map( ( { id } ) => id ) ).toEqual( [ 'admin' , 'storage' , 'disks' ] ) ;
    expect( findActiveTrail( NAVIGATION , '/nowhere' ) ).toEqual( [] ) ;
    expect( findActiveTrail( NAVIGATION , null ) ).toEqual( [] ) ;
} ) ;

describe( 'the script of the first paint' , () =>
{
    const before = { document : globalThis.document , localStorage : globalThis.localStorage , matchMedia : globalThis.matchMedia } ;

    afterEach( () => { Object.assign( globalThis , before ) ; } ) ;

    const run = ( options , width , stored ) =>
    {
        let state ;

        // A width in pixels, against `(min-width: 768px)`.
        globalThis.matchMedia   = query => ( { matches : width >= Number.parseInt( query.split( ':' )[ 1 ] , 10 ) } ) ;
        globalThis.localStorage = { getItem : key => ( key === options.storageKey ? stored : null ) } ;
        globalThis.document     = { documentElement : { setAttribute : ( name , value ) => { state = [ name , value ] ; } } } ;

        new Function( getSidebarScript( options ) )() ;

        return state ;
    } ;

    test( 'says what the menu says, for every width and choice' , () =>
    {
        const widths = { 375 : DRAWER , 768 : TABLET , 1023 : TABLET , 1024 : WIDE , 1920 : WIDE } ;

        for ( const [ width , zone ] of Object.entries( widths ) )
        {
            for ( const kept of [ null , {} , { tablet : OPEN } , { wide : RAIL } , { tablet : OPEN , wide : RAIL } , { tablet : 'other' } ] )
            {
                expect( run( { storageKey : 'key' } , Number( width ) , JSON.stringify( kept ) ) ).toEqual( [ 'data-sidebar' , resolveSidebarState( zone , kept ) ] ) ;
            }
        }
    } ) ;

    test( 'by default, icons on a tablet and names on a wide screen' , () =>
    {
        expect( run( {} , 800 )[ 1 ] ).toBe( RAIL ) ;
        expect( run( {} , 1200 )[ 1 ] ).toBe( OPEN ) ;
        expect( run( { wide : 'xl' } , 1200 )[ 1 ] ).toBe( RAIL ) ;
        expect( run( { breakpoint : 'lg' } , 800 )[ 1 ] ).toBe( DRAWER ) ;
        expect( sidebarQueries( { breakpoint : 'nowhere' } ) ).toEqual( sidebarQueries() ) ;
    } ) ;

    test( 'a storage that cannot be read, or a key that closes the script, breaks nothing' , () =>
    {
        expect( run( { storageKey : 'key' } , 1200 , '{broken' )[ 1 ] ).toBe( OPEN ) ;
        expect( getSidebarScript( { storageKey : '</script>' } ) ).not.toContain( '</script>' ) ;
    } ) ;
} ) ;
