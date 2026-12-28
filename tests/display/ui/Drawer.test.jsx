import '../../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Drawer from '../../../src/display/ui/Drawer' ;

import { withLocale } from '../../support/locale' ;
import { withRoute }  from '../../support/route' ;

const render = props => renderToStaticMarkup( withRoute( '/' , withLocale( {} , <Drawer sideBar={ <a href="/">Home</a> } { ...props }>Page</Drawer> ) ) ) ;

test( 'open, what closes the drawer is a button ; closed, nothing more is reached by the keyboard' , () =>
{
    expect( render( { open : true } ) ).toContain( '<button aria-label="Close sidebar" class="drawer-overlay" type="button"></button>' ) ;
    expect( render() ).not.toContain( '<button' ) ;
} ) ;

test( 'the checkbox behind the drawer is for the styles only' , () =>
{
    expect( render() ).toMatch( /<input [^>]*type="checkbox" tabindex="-1" aria-hidden="true"/ ) ;
} ) ;
