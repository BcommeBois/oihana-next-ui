import '../../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LinkTabs from '../../../src/components/tabs/LinkTabs' ;

import { withRoute } from '../../support/route' ;

const Icon = props => <svg { ...props } /> ;

const render = ( address , props ) => renderToStaticMarkup( withRoute( address , <LinkTabs { ...props } /> ) ) ;

test( 'the page written for a bar read by path' , () =>
{
    expect( render( '/a/csv/1' , { className : 'mb-4' , counts : { team : 4 } , labels : { exports : 'Exports' } , pendingIndicator : true , tabs :
    [
        { id : 'home' , href : '/a' , label : 'Home' , exact : true , Icon } ,
        { id : 'team' , href : '/a/team' , label : 'Team' } ,
        { id : 'reports' , label : 'Reports' , color : '#0ea5e9' , Icon , children :
        [
            { id : 'day' , href : '/a/day' , label : 'Day' , count : 0 } ,
            { id : 'exports' , children : [ { id : 'csv' , href : '/a/csv' , label : 'CSV' } , { id : 'pdf' , href : '/a/pdf' , label : 'PDF' } ] } ,
        ] } ,
    ] } ) ).toMatchInlineSnapshot(`"<div role="tablist" class="tabs tabs-border mb-4"><a aria-selected="false" class="tab gap-2" role="tab" href="/a"><svg class="size-4" aria-hidden="true"></svg>Home</a><a aria-selected="false" class="tab gap-2" role="tab" href="/a/team">Team<span class="badge badge-ghost badge-soft badge-xs tabular-nums">4</span></a><div class="w-fit dropdown dropdown-bottom dropdown-start"><button type="button" role="tab" class="relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 px-3 text-sm transition-colors text-base-content" aria-expanded="false" aria-haspopup="menu" aria-selected="true"><svg class="size-4" aria-hidden="true"></svg>Reports<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="size-4 opacity-60 transition-transform motion-reduce:transition-none" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg><span class="absolute bottom-0 left-[10%] right-[10%] z-10 h-0.75 rounded-full bg-primary" style="background-color:#0ea5e9"></span></button></div></div>"`) ;
} ) ;

test( 'the page written for a bar read by parameter' , () =>
{
    expect( render( '/a?status=open&page=3&q=x' , { paramName : 'status' , resetParams : [ 'page' ] , tabs :
    [
        { id : 'open' , value : 'open' , label : 'Open' , count : 1284 } ,
        { id : 'all' , value : null , label : 'All' } ,
    ] } ) ).toMatchInlineSnapshot(`"<div role="tablist" class="tabs tabs-border"><a aria-selected="true" class="tab gap-2 tab-active" role="tab" href="/a?status=open&amp;q=x">Open<span class="badge badge-ghost badge-soft badge-xs tabular-nums">1,284</span><span class="absolute bottom-0 left-[10%] right-[10%] z-10 h-0.75 rounded-full bg-primary"></span></a><a aria-selected="false" class="tab gap-2" role="tab" href="/a?q=x">All</a></div>"`) ;
} ) ;

test( 'the page written with a reading of the host' , () =>
{
    expect( render( '/a' , { isActive : ( tab , { pathname } ) => pathname === '/a' && tab.id === 'two' , tabs : [ { id : 'one' , href : '/a' } , { id : 'two' , href : '/b' } ] , labels : {} } ) ).toMatchInlineSnapshot(`"<div role="tablist" class="tabs tabs-border"><a aria-selected="false" class="tab gap-2" role="tab" href="/a">one</a><a aria-selected="true" class="tab gap-2 tab-active" role="tab" href="/b">two<span class="absolute bottom-0 left-[10%] right-[10%] z-10 h-0.75 rounded-full bg-primary"></span></a></div>"`) ;
} ) ;
