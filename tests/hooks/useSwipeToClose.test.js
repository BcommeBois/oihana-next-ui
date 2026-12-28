import { describe , expect , test } from 'bun:test' ;

import { isClosingSwipe , SWIPE_DISTANCE , SWIPE_VELOCITY } from '../../src/hooks/useSwipeToClose' ;

const LIMITS = { threshold : SWIPE_DISTANCE , velocityThreshold : SWIPE_VELOCITY } ;

const drag = ( movement , direction , velocity = [ 0 , 0 ] , last = true ) => ( { direction , last , movement , velocity } ) ;

describe( 'isClosingSwipe' , () =>
{
    test( 'down : past the distance, or fast' , () =>
    {
        const down = state => isClosingSwipe( state , { ...LIMITS , direction : 'down' } ) ;

        expect( down( drag( [ 0 , 81 ] , [ 0 , 1 ] ) ) ).toBe( true ) ;
        expect( down( drag( [ 0 , 80 ] , [ 0 , 1 ] ) ) ).toBe( false ) ;
        expect( down( drag( [ 0 , 20 ] , [ 0 , 1 ] , [ 0 , 0.6 ] ) ) ).toBe( true ) ;
        expect( down( drag( [ 0 , -120 ] , [ 0 , -1 ] , [ 0 , 2 ] ) ) ).toBe( false ) ;
        expect( down( drag( [ 0 , 120 ] , [ 0 , 1 ] , [ 0 , 2 ] , false ) ) ).toBe( false ) ;
    } ) ;

    test( 'left : past the distance, or fast' , () =>
    {
        const left = state => isClosingSwipe( state , { ...LIMITS , direction : 'left' } ) ;

        expect( left( drag( [ -81 , 0 ] , [ -1 , 0 ] ) ) ).toBe( true ) ;
        expect( left( drag( [ -10 , 0 ] , [ -1 , 0 ] , [ 0.6 , 0 ] ) ) ).toBe( true ) ;
        expect( left( drag( [ 120 , 0 ] , [ 1 , 0 ] , [ 2 , 0 ] ) ) ).toBe( false ) ;
    } ) ;
} ) ;
