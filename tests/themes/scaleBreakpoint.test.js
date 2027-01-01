import { expect , test } from 'bun:test' ;

import scaleBreakpoint from '../../src/themes/helpers/scaleBreakpoint' ;

test( 'the first breakpoint with as much room as at 100 %' , () =>
{
    expect( [ 1 , 1.25 , 1.5 , 1.75 , 2 ].map( scale => scaleBreakpoint( 'sm' , scale ) ) ).toEqual( [ 'sm' , 'lg' , 'lg' , 'xl' , 'xl' ] ) ;
    expect( [ 1 , 1.25 , 1.5 , 1.75 , 2 ].map( scale => scaleBreakpoint( 'md' , scale ) ) ).toEqual( [ 'md' , 'lg' , 'xl' , '2xl' , '2xl' ] ) ;
} ) ;

test( 'the widest one is never passed' , () =>
{
    expect( scaleBreakpoint( 'lg' , 2 ) ).toBe( '2xl' ) ;
    expect( scaleBreakpoint( '2xl' , 2 ) ).toBe( '2xl' ) ;
} ) ;

test( 'smaller texts, and what is not a breakpoint, change nothing' , () =>
{
    expect( scaleBreakpoint( 'md' , 0.9 ) ).toBe( 'md' ) ;
    expect( scaleBreakpoint( 'md' ) ).toBe( 'md' ) ;
    expect( [ null , undefined , false , true , 'none' ].map( key => scaleBreakpoint( key , 2 ) ) ).toEqual( [ null , undefined , false , true , 'none' ] ) ;
} ) ;
