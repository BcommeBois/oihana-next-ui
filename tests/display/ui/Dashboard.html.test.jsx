import '../../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ApplicationContext from '../../../src/contexts/application/context' ;
import ConfigContext      from '../../../src/contexts/config/context' ;
import NavigationProvider from '../../../src/contexts/navigation/provider' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '../../../src/contexts/navigation/types' ;

import Dashboard from '../../../src/display/ui/Dashboard' ;

import { withLocale } from '../../support/locale' ;
import { withRoute }  from '../../support/route' ;

const Icon = ( { size } ) => <svg height={ size } /> ;

const NAVIGATION =
[
    { id : 'home' , type : LINK , Icon , label : 'Home' , path : '/' , badge : { label : '3' } } ,
    { id : 'settings' , type : TITLE , label : 'Settings' } ,
    { type : DIVIDER } ,
    { id : 'reports' , type : COLLAPSE , Icon , label : 'Reports' , items : [ { id : 'day' , type : LINK , label : 'Day' , path : '/reports/day' } ] } ,
] ;

const CONFIG =
{
    ui :
    {
        sidebar : { className : 'bg-base-200 lg:w-76' , navigation : { show : true } } ,
        version : { version : '1.2.0' } ,
    } ,
} ;

const NONE = { fullscreen : false , lang : false , theme : false } ;

const render = ( props , ui , shown ) => renderToStaticMarkup( withRoute( '/reports/day' , withLocale( { title : 'My application' } ,
    <ConfigContext value={ { config : { ui : { ...CONFIG.ui , ...ui } } } }>
        <ApplicationContext value={ { showNavbar : true , showSidebar : true , ...shown } }>
            <NavigationProvider defaultMode="auto" defaultNavigation={ NAVIGATION }>
                <Dashboard navbarProps={ { controls : NONE } } { ...props }>Page</Dashboard>
            </NavigationProvider>
        </ApplicationContext>
    </ConfigContext> ) ) ) ;

// Written before `rail` existed : an application that does not ask for it keeps the same page.
test( 'without `rail`, the page is the one of before' , () =>
{
    expect( render( { skipLinks : false } ) ).toMatchInlineSnapshot(`"<div class="drawer lg:drawer-open"><input id="_R_5_" class="drawer-toggle" type="checkbox" tabindex="-1" aria-hidden="true"/><div class="drawer-content relative flex flex-col h-dvh min-w-0 overflow-y-auto"><nav class="navbar"><div class="navbar-start gap-2 mx-1 min-w-0 w-auto flex-1"><button class="btn btn-square btn-ghost lg:hidden" aria-label="Open sidebar" type="button"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="size-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></button><a class="text-md font-heading min-w-0 truncate" href="/"><span>My application</span></a></div><div class="navbar-end gap-1 mx-2 w-auto shrink-0"></div></nav><main class="flex flex-1 flex-col *:min-w-0">Page</main></div><div class="drawer-side z-50"><label for="_R_5_" class="drawer-overlay" aria-label="Close sidebar"></label><aside class="h-full flex flex-col items-center p-0 touch-pan-y bg-base-200 lg:w-76"><div class="flex-1 overflow-y-auto min-h-0 w-full touch-pan-y"><div class="flex flex-1 flex-col w-full text-base-content p-1 touch-pan-y"><ul class="menu w-full gap-2"><li><a class="" href="/"><svg height="1.25rem"></svg>Home<span class="badge whitespace-nowrap">3</span></a></li><li class="menu-title">Settings</li><div class="divider my-1 px-2"></div><li><details open="" data-nav-id="reports" data-active-ancestor="true"><summary class="text-base-content font-semibold"><svg height="1.25rem"></svg>Reports</summary><ul><li><a aria-current="page" class="[--fx-noise:none] [--menu-active-bg:transparent] [--menu-active-fg:currentColor] hover:[--menu-active-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] focus-visible:[--menu-active-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] bg-base-content/10 focus-visible:bg-base-content/20 font-medium" data-active="true" href="/reports/day">Day</a></li></ul></details></li></ul></div></div><div class="flex flex-none justify-center w-full p-3 text-xs text-center text-base-content font-serif">version 1.2.0</div></aside></div></div>"`) ;
} ) ;

test( 'and so it is with the search, under a bar of the whole width' , () =>
{
    expect( render( { layout : 'top' , search : { menu : true } , skipLinks : false } ) ).toMatchInlineSnapshot(`"<div class="flex flex-col h-dvh"><nav class="navbar"><div class="navbar-start gap-2 mx-1 min-w-0 w-auto flex-1"><button class="btn btn-square btn-ghost lg:hidden" aria-label="Open sidebar" type="button"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="size-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></button><a class="text-md font-heading min-w-0 truncate" href="/"><span>My application</span></a></div><div class="navbar-end gap-1 mx-2 w-auto shrink-0"></div></nav><div class="drawer lg:drawer-open flex-1 min-h-0"><input id="_R_7_" class="drawer-toggle" type="checkbox" tabindex="-1" aria-hidden="true"/><div class="drawer-content relative flex flex-col h-dvh min-w-0 overflow-y-auto !h-full"><main class="flex flex-1 flex-col *:min-w-0">Page</main></div><div class="drawer-side z-50 !h-full"><label for="_R_7_" class="drawer-overlay" aria-label="Close sidebar"></label><aside class="h-full flex flex-col items-center p-0 touch-pan-y bg-base-200 lg:w-76"><search class="w-full flex-none px-2 py-2"><div class="flex flex-col gap-2"><div class="join"><label class="input input-md join-item grow"><div class="label"><div class="flex items-center justify-center opacity-50"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"></path></svg></div></div><input aria-invalid="false" id="_R_ejn_" type="text" autoComplete="off" class="grow" placeholder="Find a page…" aria-autocomplete="list" aria-expanded="false" role="combobox" aria-label="Find a page" value=""/></label></div></div></search><p class="sr-only" role="status"></p><div class="flex-1 overflow-y-auto min-h-0 w-full touch-pan-y"><div class=""><div class="flex flex-1 flex-col w-full text-base-content p-1 touch-pan-y"><ul class="menu w-full gap-2"><li><a class="" href="/"><svg height="1.25rem"></svg>Home<span class="badge whitespace-nowrap">3</span></a></li><li class="menu-title">Settings</li><div class="divider my-1 px-2"></div><li><details open="" data-nav-id="reports" data-active-ancestor="true"><summary class="text-base-content font-semibold"><svg height="1.25rem"></svg>Reports</summary><ul><li><a aria-current="page" class="[--fx-noise:none] [--menu-active-bg:transparent] [--menu-active-fg:currentColor] hover:[--menu-active-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] focus-visible:[--menu-active-bg:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] bg-base-content/10 focus-visible:bg-base-content/20 font-medium" data-active="true" href="/reports/day">Day</a></li></ul></details></li></ul></div></div></div><div class="flex flex-none justify-center w-full p-3 text-xs text-center text-base-content font-serif">version 1.2.0</div></aside></div></div></div>"`) ;
} ) ;

test( 'the first links go to the content, and to the menu when it is beside the page' , () =>
{
    const html = render() ;

    const [ content , menu ] = [ ...html.matchAll( /<a class="btn[^"]*" href="#([^"]+)">/g ) ].map( ( [ , id ] ) => id ) ;

    expect( html.indexOf( `#${ content }` ) ).toBeLessThan( html.indexOf( '<nav' ) ) ;
    expect( html ).toMatch( new RegExp( `<main[^>]*id="${ content }"` ) ) ;
    expect( html ).toMatch( new RegExp( `<div class="drawer-side[^>]*id="${ menu }"` ) ) ;
    expect( html ).toContain( 'max-lg:hidden' ) ;
    expect( render( { breakpoint : 'xl' } ) ).toContain( 'max-xl:hidden' ) ;
} ) ;

test( 'they can be turned off' , () =>
{
    expect( render( { skipLinks : false } ) ).not.toContain( 'Skip to' ) ;
    expect( render( {} , { dashboard : { skipLinks : false } } ) ).not.toContain( 'Skip to' ) ;
} ) ;

test( 'without a menu, there is no link to it' , () =>
{
    const html = render( {} , {} , { showSidebar : false } ) ;

    expect( html ).toContain( 'Skip to content' ) ;
    expect( html ).not.toContain( 'Skip to menu' ) ;
} ) ;

test( 'they are there under a bar of the whole width, and with a menu that folds' , () =>
{
    expect( render( { layout : 'top' } ) ).toMatch( /Skip to menu.*<nav/ ) ;
    expect( render( { rail : true } ) ).toContain( 'max-md:hidden' ) ;
} ) ;
