import '../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ApplicationProvider from '../../src/contexts/application/provider' ;
import useApplication      from '../../src/contexts/application/useApplication' ;

const IN_FRAME = 'lg:[.drawer-content>main>&]:overflow-visible' ;

const Names = () => useApplication().rootClassName ;

const namesOf = className => renderToStaticMarkup( <ApplicationProvider className={ className }><Names /></ApplicationProvider> )
    .replaceAll( '&gt;' , '>' ).replaceAll( '&amp;' , '&' ).split( ' ' ).filter( name => name.includes( 'overflow-' ) ) ;

test( 'the box of a page scrolls, unless a frame around it does' , () =>
{
    expect( namesOf() ).toEqual( [ 'overflow-y-scroll' , IN_FRAME ] ) ;
    expect( namesOf( 'bg-base-200' ) ).toEqual( [ 'overflow-y-scroll' , IN_FRAME ] ) ;
} ) ;

test( 'an `overflow-*` of the application is kept' , () =>
{
    expect( namesOf( 'overflow-hidden' ) ).toEqual( [ 'overflow-hidden' ] ) ;
    expect( namesOf( 'lg:overflow-x-auto' ) ).toEqual( [ 'overflow-y-scroll' , 'lg:overflow-x-auto' ] ) ;
} ) ;
