import '../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

import useActiveLink from '../../src/hooks/useActiveLink' ;

import { runHook } from '../support/hook' ;

const kept = Object.getOwnPropertyDescriptor( globalThis , 'window' ) ;

/** Whether a click on the link is stopped : `shown` is the path of the page, `located` the address of the browser. */
const isStopped = ( href , shown , located ) =>
{
    const { pathname , search } = new URL( located , 'https://example.com' ) ;

    globalThis.window.location = { pathname , search } ;

    let stopped = false ;

    runHook( () => useActiveLink( href ) , new Map( [ [ PathnameContext , shown ] ] ) ).current.handleClick( { preventDefault : () => { stopped = true ; } } ) ;

    return stopped ;
} ;

describe( 'a click on the link of the open page' , () =>
{
    beforeAll( () => { globalThis.window = {} ; } ) ;

    afterAll( () =>
    {
        delete globalThis.window ;
        if ( kept ) { Object.defineProperty( globalThis , 'window' , kept ) ; }
    } ) ;

    test.each
    ( [
        [ 'as it is'             , '/orders'     , '/orders'  , '/orders'      , true ] ,
        [ 'with `trailingSlash`' , '/orders'     , '/orders/' , '/orders/'     , true ] ,
        [ 'with a `basePath`'    , '/orders'     , '/orders'  , '/docs/orders' , true ] ,
        [ 'another query'        , '/orders'     , '/orders'  , '/orders?p=2'  , false ] ,
        [ 'another page'         , '/team'       , '/orders'  , '/orders'      , false ] ,
        [ 'a return is loading'  , '/orders'     , '/orders'  , '/team'        , false ] ,
    ] )( '%s' , ( _ , href , shown , located , stopped ) => expect( isStopped( href , shown , located ) ).toBe( stopped ) ) ;
} ) ;
