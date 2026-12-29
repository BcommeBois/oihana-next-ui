import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import NavigationProvider from '../../../src/contexts/navigation/provider' ;

import { COLLAPSE , LINK } from '../../../src/contexts/navigation/types' ;

import Navigation from '../../../src/display/ui/Navigation' ;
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

describe( 'the menu of the sidebar' , () =>
{
    test( 'the open page is announced, and it alone' , () =>
    {
        const html = render( '/orders' , 'open' ) ;

        expect( html.match( /aria-current/g ) ).toHaveLength( 1 ) ;
        expect( html ).toMatch( /<a [^>]*aria-current="page"[^>]*href="\/orders"/ ) ;
    } ) ;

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
        expect( link( '/orders' ) ).toMatch( /class="bg-none text-inherit shadow-none bg-base-content\/10 font-medium"/ ) ;
        expect( link( '/orders' , { activeClassName : 'menu-active' } ) ).toContain( 'class="menu-active"' ) ;
        expect( link( '/' ) ).not.toContain( 'bg-none' ) ;
    } ) ;
} ) ;
