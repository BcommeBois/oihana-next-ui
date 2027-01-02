import { afterEach , beforeEach , expect , test } from 'bun:test' ;

import useFocusRoom from '../../src/hooks/useFocusRoom' ;

import { runHook } from '../support/hook' ;

const { document : before } = globalThis ;

const written = new Map() ;

beforeEach( () =>
{
    written.clear() ;

    globalThis.document = { documentElement : { style : { removeProperty : key => written.delete( key ) , setProperty : ( key , value ) => written.set( key , value ) } } } ;
} ) ;

afterEach( () =>
{
    if ( before === undefined ) { delete globalThis.document ; }
    else                        { globalThis.document = before ; }
} ) ;

test( 'keeps the height of the bar, and a little more, until the bar goes' , () =>
{
    const { unmount } = runHook( () => useFocusRoom( 64 ) ) ;

    expect( written.get( '--focus-room-bottom' ) ).toBe( '72px' ) ;

    unmount() ;

    expect( written.size ).toBe( 0 ) ;
} ) ;

test( 'keeps nothing for a bar that is not fixed, or not measured' , () =>
{
    runHook( () => useFocusRoom( 0 ) ) ;

    expect( written.size ).toBe( 0 ) ;
} ) ;
