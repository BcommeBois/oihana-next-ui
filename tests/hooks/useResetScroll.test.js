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

    test( 'leaves a page on the part its address names' , () =>
    {
        host.location.hash = '#%C3%A9t%C3%A9' ;
        open( '/guide' ) ;
        expect( frame.asked ).toEqual( [] ) ;
    } ) ;

    test( 'starts at the top when that part is not there' , () =>
    {
        host.location.hash = '#hiver' ;
        open( '/guide' ) ;
        expect( frame.asked ).toHaveLength( 1 ) ;
    } ) ;
} ) ;
