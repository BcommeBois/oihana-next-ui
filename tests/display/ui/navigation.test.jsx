import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import NavigationProvider from '../../../src/contexts/navigation/provider' ;

import { COLLAPSE , LINK } from '../../../src/contexts/navigation/types' ;

import Navigation from '../../../src/display/ui/Navigation' ;
import Collapse   from '../../../src/display/ui/navigation/Collapse' ;
import Link       from '../../../src/display/ui/navigation/Link' ;

import { withLocale } from '../../support/locale' ;
import { withRoute }  from '../../support/route' ;

const NAVIGATION =
[
    { id : 'home'  , type : LINK , label : 'Home' , path : '/' } ,
    { id : 'sales' , type : COLLAPSE , label : 'Sales' , items : [ { id : 'orders' , type : LINK , label : 'Orders' , path : '/orders' } ] } ,
] ;

const render = ( address , mode ) => renderToStaticMarkup( withRoute( address , withLocale( {} ,
    <NavigationProvider defaultMode={ mode } defaultNavigation={ NAVIGATION }><Navigation /></NavigationProvider> ) ) ) ;

const link = ( address , props ) => renderToStaticMarkup( withRoute( address , <Link label="Orders" path="/orders" { ...props } /> ) ) ;

// In a page of its own : here, everything is loaded already.
test( 'each part of a menu can be imported alone' , () =>
{
    for ( const name of [ 'Collapse' , 'Items' , 'Menu' ] )
    {
        const { exitCode , stderr } = Bun.spawnSync( [ process.execPath , '-e' , `await import( '${ import.meta.dir }/../../../src/display/ui/navigation/${ name }.jsx' )` ] ) ;

        expect( [ name , exitCode , exitCode ? stderr.toString() : '' ] ).toEqual( [ name , 0 , '' ] ) ;
    }
} ) ;

describe( 'the menu of the sidebar' , () =>
{
    test( 'the open page is announced, and it alone' , () =>
    {
        const html = render( '/orders' , 'open' ) ;

        expect( html.match( /aria-current/g ) ).toHaveLength( 1 ) ;
        expect( html ).toMatch( /<a [^>]*aria-current="page"[^>]*href="\/orders"/ ) ;
    } ) ;

    test( 'an address that ends with a slash is the page too' , () =>
        expect( link( '/orders/' ) ).toContain( 'aria-current="page"' ) ) ;

    test( 'a page under an entry marks the entry, not as the page itself' , () =>
        expect( render( '/orders/12' , 'open' ) ).toMatch( /<a [^>]*aria-current="true"[^>]*href="\/orders"/ ) ) ;

    test( 'a closed group says the page is inside' , () =>
    {
        expect( render( '/orders' , 'closed' ) ).toMatch( /<summary aria-current="true"/ ) ;
        expect( render( '/' , 'closed' ) ).not.toContain( '<summary aria-current' ) ;
        expect( render( '/orders' , 'open' ) ).not.toContain( '<summary aria-current' ) ;
    } ) ;

    test( 'the look is the one of the active style, daisyUI adds none' , () =>
    {
        expect( link( '/orders' ) ).toContain( '[--menu-active-bg:transparent]' ) ;
        expect( link( '/orders' ) ).toContain( ' bg-base-content/10 ' ) ;
        expect( link( '/orders' , { activeClassName : 'btn btn-primary' } ) ).not.toMatch( /[" ](?:bg|text|shadow)-/ ) ;
        expect( link( '/orders' , { activeClassName : 'menu-active' } ) ).toContain( 'class="menu-active"' ) ;
        expect( link( '/' ) ).not.toContain( '--menu-active' ) ;
    } ) ;

    test( 'a closed group keeps its hover and its focus, and the background of the host' , () =>
    {
        const group = props => renderToStaticMarkup( withRoute( '/orders' , withLocale( {} ,
            <NavigationProvider defaultMode="closed" defaultNavigation={ NAVIGATION }><Collapse { ...NAVIGATION[ 1 ] } { ...props } /></NavigationProvider> ) ) ) ;

        expect( group() ).toContain( 'focus-visible:[--summary-bg:' ) ;
        expect( group() ).toContain( 'bg-(color:--summary-bg)' ) ;
        expect( group( { activeAncestorClassName : 'bg-primary' } ) ).not.toContain( 'bg-(color:' ) ;
    } ) ;

    test( 'a group whose entries are not those of the provider is marked too' , () =>
    {
        const group = address => renderToStaticMarkup( withRoute( address , withLocale( {} ,
            <NavigationProvider defaultMode="closed" defaultNavigation={ [ { id : 'team' , type : LINK , label : 'Team' , path : '/team' } ] }>
                <Collapse id="own" label="Own" items={ [ { id : 'members' , type : LINK , label : 'Members' , path : '/team/members' } ] } />
            </NavigationProvider> ) ) ) ;

        expect( group( '/team/members' ) ).toMatch( /<summary aria-current="true"/ ) ;
        expect( group( '/team' ) ).not.toContain( '<summary aria-current' ) ;
    } ) ;

    test( 'of two closed groups, only the one of the entry is marked' , () =>
    {
        const navigation =
        [
            { id : 'a' , type : COLLAPSE , label : 'A' , items : [ { id : 'me'        , type : LINK , label : 'Me'        , path : '/me' } ] } ,
            { id : 'b' , type : COLLAPSE , label : 'B' , items : [ { id : 'customers' , type : LINK , label : 'Customers' , path : '/me/customers' } ] } ,
        ] ;

        const html = renderToStaticMarkup( withRoute( '/me/customers/1' , withLocale( {} ,
            <NavigationProvider defaultMode="closed" defaultNavigation={ navigation }><Navigation /></NavigationProvider> ) ) ) ;

        expect( [ ...html.matchAll( /<summary aria-current="true"[^>]*>([^<]*)/g ) ].map( ( [ , label ] ) => label ) ).toEqual( [ 'B' ] ) ;
        expect( html.match( /data-active-ancestor/g ) ).toHaveLength( 1 ) ;
        expect( html.match( /<summary[^>]*font-semibold/g ) ).toHaveLength( 1 ) ;
    } ) ;
} ) ;
