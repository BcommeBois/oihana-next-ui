import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { PathnameContext , SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

import useResetScroll from '../../src/hooks/useResetScroll' ;

import { runHook } from '../support/hook' ;
import { install , makeFrame , makePart } from '../support/scroller' ;

describe( 'useResetScroll' , () =>
{
    /** The browser goes to a part 300 down, then the room over it is made. */
    const THERE = [ { behavior : 'auto' , part : 'été' } , { behavior : 'auto' , top : 284 } ] ;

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
        expect( frame.asked ).toEqual( THERE ) ;
    } ) ;

    test( 'does not leave that part under the bar of the frame' , () =>
    {
        frame.children = [ { css : { position : 'sticky' , top : '0px' } , getBoundingClientRect : () => ( { height : 40 } ) } ] ;
        host.location.hash = '#%C3%A9t%C3%A9' ;
        open( '/guide' ) ;
        expect( frame.asked.at( -1 ) ).toEqual( { behavior : 'auto' , top : 244 } ) ;
    } ) ;

    test( 'leaves the frame where it is for an address that names it' , () =>
    {
        host.location.hash = '#%C3%A9t%C3%A9' ;
        frame.contains     = () => false ;
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [ THERE[ 0 ] ] ) ;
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
        expect( [ block.open , frame.asked ] ).toEqual( [ true , THERE ] ) ;

        // The page itself did not go there : the block was closed.
        block.open                = false ;
        document.body             = { children : [] } ;
        document.scrollingElement = frame ;
        open( '/guide' ) ;
        expect( [ block.open , frame.asked.length ] ).toEqual( [ true , 2 * THERE.length ] ) ;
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
