import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { PathnameContext , SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

import useResetScroll from '../../src/hooks/useResetScroll' ;

import { runHook } from '../support/hook' ;
import { install , makeFrame , makePart } from '../support/scroller' ;

describe( 'useResetScroll' , () =>
{
    let frame , host ;

    const open = pathname => runHook( () => useResetScroll( { current : frame } ) , new Map( [ [ PathnameContext , pathname ] , [ SearchParamsContext , new URLSearchParams() ] ] ) ) ;

    beforeEach( () =>
    {
        host  = install() ;
        frame = makeFrame() ;
        host.parts.set( 'été' , makePart( frame , 'été' , 300 ) ) ;
    } ) ;

    afterEach( () => host.restore() ) ;

    test( 'starts a page at its top' , () =>
    {
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [ { behavior : 'auto' , top : 0 } ] ) ;
    } ) ;

    test( 'goes to the part its address names' , () =>
    {
        host.location.hash = '#%C3%A9t%C3%A9' ;
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [ { behavior : 'auto' , part : 'été' } ] ) ;
    } ) ;

    test( 'leaves the page itself to the browser' , () =>
    {
        host.location.hash = '#%C3%A9t%C3%A9' ;
        document.scrollingElement = frame ;
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [] ) ;
    } ) ;

    test( 'does not move the page around a frame that does not scroll' , () =>
    {
        host.location.hash = '#%C3%A9t%C3%A9' ;
        frame.css = { overflowY : 'visible' } ;
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [] ) ;
    } ) ;

    test( 'opens the closed block that holds that part' , () =>
    {
        const block = { closest : () => null , open : false } ;

        host.location.hash = '#%C3%A9t%C3%A9' ;
        host.parts.get( 'été' ).block = block ;
        open( '/guide' ) ;
        expect( [ block.open , frame.asked ] ).toEqual( [ true , [ { behavior : 'auto' , part : 'été' } ] ] ) ;

        // The page itself did not go there : the block was closed.
        block.open                = false ;
        document.scrollingElement = frame ;
        open( '/guide' ) ;
        expect( [ block.open , frame.asked.length ] ).toEqual( [ true , 2 ] ) ;
    } ) ;

    test( 'starts at the top when that part is hidden' , () =>
    {
        host.location.hash = '#%C3%A9t%C3%A9' ;
        host.parts.get( 'été' ).hidden = true ;
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [ { behavior : 'auto' , top : 0 } ] ) ;
    } ) ;

    test( 'starts at the top when that part is not there' , () =>
    {
        host.location.hash = '#hiver' ;
        open( '/guide' ) ;
        expect( frame.asked ).toHaveLength( 1 ) ;
    } ) ;
} ) ;
