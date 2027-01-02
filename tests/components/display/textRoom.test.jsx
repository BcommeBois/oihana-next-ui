import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { createRef } from 'react' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ApplicationContext from '../../../src/contexts/application/context' ;
import ConfigContext      from '../../../src/contexts/config/context' ;
import DisplayContext     from '../../../src/contexts/display/context' ;
import LangContext        from '../../../src/contexts/lang/context' ;
import LocaleContext      from '../../../src/contexts/locale/context' ;
import NavigationProvider from '../../../src/contexts/navigation/provider' ;

import Calendar           from '../../../src/components/dates/Calendar' ;
import MonthGrid          from '../../../src/components/dates/calendar/MonthGrid' ;
import rows               from '../../../src/components/dates/calendar/rows' ;
import OptionFilterPicker from '../../../src/components/filters/OptionFilterPicker' ;
import PageHeader         from '../../../src/components/headers/PageHeader' ;
import ViewerDialog       from '../../../src/components/modals/ViewerDialog' ;
import GroupBrowser       from '../../../src/components/panels/GroupBrowser' ;
import SplitPanel         from '../../../src/components/panels/SplitPanel' ;
import SplitView          from '../../../src/components/panels/SplitView' ;
import Popover            from '../../../src/components/Popover' ;
import ResponsiveLinkTabs from '../../../src/components/tabs/ResponsiveLinkTabs' ;

import Dashboard from '../../../src/display/ui/Dashboard' ;
import Drawer    from '../../../src/display/ui/Drawer' ;

import { breakpointsKeys } from '../../../src/themes/enums/breakpoints' ;

import useBreakpoint  from '../../../src/themes/hooks/useBreakpoint' ;
import useBreakpoints from '../../../src/themes/hooks/useBreakpoints' ;

import { findElement , runHook } from '../../support/hook' ;
import { withLocale }            from '../../support/locale' ;
import { withRoute }             from '../../support/route' ;

const display = scale => ( { levels : [] , scale , text : scale * 100 } ) ;

const draw = ( element , scale ) => renderToStaticMarkup( withRoute( '/' , withLocale( {} , scale === undefined ? element : <DisplayContext value={ display( scale ) }>{ element }</DisplayContext> ) ) ) ;

const contexts = scale => new Map( [ [ DisplayContext , display( scale ) ] , [ LangContext , { lang : 'en' , languages : [ 'en' ] , setLang : () => {} } ] , [ LocaleContext , { getLocale : ( _path , value ) => value } ] ] ) ;

const run = ( hook , scale ) => runHook( hook , contexts( scale ) ).current ;

const host = Object.fromEntries( [ 'HTMLElement' , 'cancelAnimationFrame' , 'document' , 'requestAnimationFrame' , 'window' ].map( name => [ name , globalThis[ name ] ] ) ) ;

let width = 1280 ;

beforeEach( () =>
{
    width = 1280 ;

    const matchMedia = query => ( { addEventListener : () => {} , matches : width >= Number.parseFloat( query.split( ':' )[ 1 ] ) , removeEventListener : () => {} } ) ;

    globalThis.HTMLElement           = class {} ;
    globalThis.cancelAnimationFrame  = () => {} ;
    globalThis.document              = Object.assign( new EventTarget() , { activeElement : null } ) ;
    globalThis.requestAnimationFrame = () => 0 ;
    globalThis.window                = Object.assign( new EventTarget() , { innerHeight : 800 , innerWidth : width , matchMedia } ) ;
} ) ;

afterEach( () => Object.assign( globalThis , host ) ) ;

const tabs = [ { id : 'a' , label : 'A' , href : '/' } , { id : 'b' , label : 'B' , href : '/b' } ] ;

const groups = <GroupBrowser groups={ [ { id : 'g' , label : 'G' } ] } value="g">content</GroupBrowser> ;
const header = <PageHeader right={ <i /> } title="Invoices" /> ;
const panel  = <SplitPanel breakpoint="md" panel="panel">content</SplitPanel> ;
const row    = <ResponsiveLinkTabs compactBelow="md" tabs={ tabs } /> ;
const shell  = <ApplicationContext value={ { showNavbar : true , showSidebar : true } }><Drawer breakpoint="md" sideBar="menu">page</Drawer></ApplicationContext> ;
const view   = <SplitView first="first" second="second" /> ;
const viewer = <ViewerDialog fullScreenBreakpoint="md" title="Plan">plan</ViewerDialog> ;

describe( 'what goes by breakpoint' , () =>
{
    test.each
    ( [
        [ 'the groups' , groups , 'md:grid-cols-' ] ,
        [ 'the header' , header , 'max-sm:flex-wrap' ] ,
        [ 'the panel'  , panel  , 'md:drawer-open' ] ,
        [ 'the tabs'   , row    , 'max-md:hidden' ] ,
        [ 'the menu'   , shell  , 'md:drawer-open' ] ,
        [ 'the zones'  , view   , 'md:flex-row' ] ,
        [ 'the viewer' , viewer , 'md:h-[85vh]' ] ,
    ] )( '%s : the same at 100 %, later with larger texts' , ( _name , element , sign ) =>
    {
        const has = ( html , wanted ) => new RegExp( `[\\s"]${ wanted.replaceAll( /[[\]]/g , '\\$&' ) }` ).test( html ) ;

        const larger = sign.includes( 'sm:' ) ? sign.replace( 'sm:' , 'xl:' ) : sign.replace( 'md:' , '2xl:' ) ;

        expect( draw( element , 1 ) ).toBe( draw( element ) ) ;
        expect( has( draw( element ) , sign ) ).toBe( true ) ;
        expect( has( draw( element , 2 ) , sign ) ).toBe( false ) ;
        expect( has( draw( element , 2 ) , larger ) ).toBe( true ) ;
    } ) ;

    test( 'the menu of the page, its button and the link that leads to it change together' , () =>
    {
        const page = scale => draw( <ConfigContext value={ { config : {} } }><ApplicationContext value={ { showNavbar : false , showSidebar : true } }><NavigationProvider defaultNavigation={ [] }><Dashboard breakpoint="md">page</Dashboard></NavigationProvider></ApplicationContext></ConfigContext> , scale ) ;

        expect( page( 1 ) ).toContain( 'md:drawer-open' ) ;
        expect( page( 1 ) ).toContain( 'max-md:hidden' ) ;
        expect( page( 1.5 ) ).toContain( ' xl:drawer-open' ) ;
        expect( page( 1.5 ) ).toContain( 'max-xl:hidden' ) ;
    } ) ;

    test( 'the calendar has its classes for every breakpoint' , () =>
    {
        expect( Object.keys( rows ) ).toEqual( breakpointsKeys ) ;

        const shape = key => JSON.stringify( rows[ key ] ).replaceAll( `${ key }:` , '' ) ;

        for ( const key of breakpointsKeys )
        {
            expect( shape( key ) ).toBe( shape( 'sm' ) ) ;
        }
    } ) ;
} ) ;

describe( 'what reads the width' , () =>
{
    test( 'the size of the texts counts when it is asked for' , () =>
    {
        expect( run( () => useBreakpoint( 'md' ) , 2 ) ).toBe( true ) ;
        expect( run( () => useBreakpoint( 'md' , { scaled : true } ) , 1 ) ).toBe( true ) ;
        expect( run( () => useBreakpoint( 'md' , { scaled : true } ) , 1.5 ) ).toBe( true ) ;
        expect( run( () => useBreakpoint( 'md' , { scaled : true } ) , 2 ) ).toBe( false ) ;

        expect( run( () => useBreakpoints( { scaled : true } ) , 2 ) ).toEqual( { sm : true , md : false , lg : false , xl : false , '2xl' : false } ) ;
    } ) ;

    test( 'two months become one' , () =>
    {
        const months = scale =>
        {
            let count = 0 ;

            findElement( run( () => Calendar( { mode : 'range' , months : 'auto' } ) , scale ) , ( { type } ) =>
            {
                count += type === MonthGrid ? 1 : 0 ;

                return false ;
            } ) ;

            return count ;
        } ;

        expect( [ 1 , 1.5 , 2 ].map( months ) ).toEqual( [ 2 , 2 , 1 ] ) ;
    } ) ;
} ) ;

describe( 'a panel' , () =>
{
    const open = ( props , scale ) => findElement( run( () => Popover( { anchorRef : createRef() , children : 'hours' , isOpen : true , ...props } ) , scale ) , element => element.props.role === 'dialog' ).props ;

    test( 'a dropdown becomes a dialog when the room is that of a phone' , () =>
    {
        expect( open( {} , 1 )[ 'aria-modal' ] ).toBeUndefined() ;
        expect( open( {} , 2 )[ 'aria-modal' ] ).toBe( 'true' ) ;
    } ) ;

    test( 'with its two buttons, what takes the focus is scrolled out from under them' , () =>
    {
        for ( const scale of [ 1 , 2 ] )
        {
            expect( open( { showFooter : true } , scale ).className ).toContain( '[--focus-room-bottom:5rem]' ) ;
            expect( open( {} , scale ).className ).not.toContain( '--focus-room' ) ;
        }
    } ) ;

    test( 'taller than the screen, it scrolls, at every size' , () =>
    {
        for ( const scale of [ 1 , 2 ] )
        {
            expect( open( {} , scale ).className ).toContain( 'overflow-y-auto' ) ;
            expect( open( {} , scale ).className ).toMatch( /\bmax-h-/ ) ;
        }
    } ) ;

    test( 'a height given by the caller is kept' , () =>
    {
        const { className } = open( { panelClassName : 'max-h-[calc(100dvh-1.5rem)]' } , 1 ) ;

        expect( className.match( /max-h-/g ) ).toHaveLength( 1 ) ;
        expect( className ).toContain( 'max-h-[calc(100dvh-1.5rem)]' ) ;
    } ) ;

    test( 'its buttons stay in view' , () =>
    {
        const footer = findElement( open( { showFooter : true } , 1 ).children , ( { props } ) => /\bsticky\b/.test( props.className ?? '' ) ) ;

        expect( footer.props.children ).toHaveLength( 2 ) ;
    } ) ;

    test( 'the list of a filter is capped in the dropdown only' , () =>
    {
        const Single = OptionFilterPicker( { options : [] } ).type ;

        const list = scale => findElement( run( () => Single( { anchorRef : createRef() , isOpen : true , options : [ { id : 'a' , name : 'A' } ] } ) , scale ) , ( { props } ) => /overflow-y-auto/.test( props.className ?? '' ) ).props.className ;

        expect( list( 1 ) ).toContain( 'max-h-72' ) ;
        expect( list( 2 ) ).not.toContain( 'max-h-72' ) ;
    } ) ;
} ) ;
