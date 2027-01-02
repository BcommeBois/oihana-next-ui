import { afterAll , describe , expect , test } from 'bun:test' ;

import { runHook } from '../support/hook' ;

// `@use-gesture` looks at the device once, when it is loaded : here a phone, or a tablet with a mouse.
const page = Object.assign( new EventTarget() ,
{
    document      : { createElement : () => {} } ,
    navigator     : { maxTouchPoints : 5 } ,
    onpointerdown : null ,
    ontouchstart  : null ,
} ) ;

const fakes = { document : page.document , HTMLElement : class {} , window : page } ;

const host = Object.keys( fakes ).map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

for ( const [ name , value ] of Object.entries( fakes ) )
{
    Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;
}

/** Loaded again for this device, and then for the tests that follow : they share their modules. */
const forget = () =>
{
    for ( const path of Object.keys( require.cache ).filter( name => /@use-gesture|useSwipeToClose\.js/.test( name ) ) )
    {
        delete require.cache[ path ] ;
    }
} ;

forget() ;

const { default : useSwipeToClose , isClosingSwipe , SWIPE_DISTANCE , SWIPE_VELOCITY } = await import( '../../src/hooks/useSwipeToClose' ) ;

afterAll( () =>
{
    forget() ;

    for ( const [ name , before ] of host )
    {
        delete globalThis[ name ] ;

        if ( before )
        {
            Object.defineProperty( globalThis , name , before ) ;
        }
    }
} ) ;

const LIMITS = { threshold : SWIPE_DISTANCE , velocityThreshold : SWIPE_VELOCITY } ;

const drag = ( xy , direction , { last = true , pointerType , velocity = [ 0 , 0 ] } = {} ) => ( { direction , event : { pointerType } , initial : [ 0 , 0 ] , last , velocity , xy } ) ;

const SLOW = 100 ;
const FAST = 4 ;

/** The time between the last move of a finger and its release, when it does not wait. */
const RELEASE = 8 ;

const START = { x : 100 , y : 300 } ;

/**
 * Presses a button of a surface, slides by `x` and `y`, and lets go.
 *
 * @returns {{ acted : boolean , closed : number }} Whether the button was clicked, and how many times the surface closed.
 */
const slide = ( { detail = 1 , direction = 'down' , pointerType = 'touch' , step = SLOW , wait = RELEASE , x = 0 , y = 0 } ) =>
{
    const panel = Object.assign( new EventTarget() , { closest : () => null , scrollTop : 0 } ) ;

    let closed = 0 ;

    const { unmount } = runHook( () => useSwipeToClose( { current : panel } , () => { closed += 1 ; } , { direction } ) ) ;

    const fire = ( target , type , time , at , more ) =>
    {
        const event = Object.assign( new Event( type , { cancelable : true } ) , { clientX : at.x , clientY : at.y , ...more } ) ;

        Object.defineProperty( event , 'timeStamp' , { value : time } ) ;
        Object.defineProperty( event , 'detail'    , { value : detail } ) ;

        target.dispatchEvent( event ) ;

        return !event.defaultPrevented ;
    } ;

    const touch = ( target , type , time , at ) =>
    {
        // A mouse sends no touch.
        if ( pointerType === 'mouse' )
        {
            return ;
        }

        const point = { clientX : at.x , clientY : at.y , identifier : 1 , target : panel } ;

        fire( target , type , time , at , { changedTouches : [ point ] , targetTouches : type === 'touchend' ? [] : [ point ] , touches : type === 'touchend' ? [] : [ point ] } ) ;
    } ;

    const steps = 4 ;
    const end   = { x : START.x + x , y : START.y + y } ;

    fire( panel , 'pointerdown' , 0 , START , { pointerType } ) ;
    touch( panel , 'touchstart' , 0 , START ) ;

    for ( let rank = 1 ; rank <= steps ; rank++ )
    {
        touch( page , 'touchmove' , rank * step , { x : START.x + x * rank / steps , y : START.y + y * rank / steps } ) ;
    }

    touch( page , 'touchend' , steps * step + wait , end ) ;

    const acted = fire( panel , 'click' , steps * step + wait , end , { pointerType } ) ;

    unmount() ;

    return { acted , closed } ;
} ;

const BUTTON = { acted : true  , closed : 0 } ;
const CLOSED = { acted : false , closed : 1 } ;

describe( 'useSwipeToClose' , () =>
{
    for ( const pointerType of [ 'touch' , 'pen' ] )
    {
        test.each( [ 0 , 4 , 8 , 12 , 15 ] )( `${ pointerType } : a press that slips by %i px clicks, and does not close` , ( by ) =>
        {
            for ( const step of [ SLOW , FAST ] )
            {
                expect( slide( { pointerType , step , y : by } ) ).toEqual( BUTTON ) ;
                expect( slide( { direction : 'left' , pointerType , step , x : -by } ) ).toEqual( BUTTON ) ;

                // The arrow of a group of the side menu, under a finger that rolls.
                expect( slide( { direction : 'left' , pointerType , step , x : by , y : by } ) ).toEqual( BUTTON ) ;
            }
        } ) ;

        test( `${ pointerType } : a drag from a button closes, and does not click it` , () =>
        {
            for ( const by of [ SWIPE_DISTANCE , 120 ] )
            {
                expect( slide( { pointerType , y : by } ) ).toEqual( CLOSED ) ;
                expect( slide( { direction : 'left' , pointerType , x : -by } ) ).toEqual( CLOSED ) ;
            }
        } ) ;

        test( `${ pointerType } : a flick closes as soon as it is no longer a press` , () =>
        {
            for ( const by of [ 16 , 30 ] )
            {
                expect( slide( { pointerType , step : FAST , y : by } ) ).toEqual( CLOSED ) ;
                expect( slide( { direction : 'left' , pointerType , step : FAST , x : -by } ) ).toEqual( CLOSED ) ;
            }
        } ) ;
    }

    test( 'a finger that waits before it lets go closes too' , () =>
    {
        expect( slide( { wait : 200 , y : 120 } ) ).toEqual( CLOSED ) ;
    } ) ;

    test( 'a short and slow slide does nothing' , () =>
    {
        expect( slide( { y : 40 } ) ).toEqual( { acted : false , closed : 0 } ) ;
    } ) ;

    test( 'a mouse on a touch device : 3 px, and it closes nothing' , () =>
    {
        expect( slide( { pointerType : 'mouse' , y : 3 } ) ).toEqual( BUTTON ) ;
        expect( slide( { pointerType : 'mouse' , y : 4 } ) ).toEqual( { acted : false , closed : 0 } ) ;
        expect( slide( { pointerType : 'mouse' , step : FAST , y : 120 } ) ).toEqual( { acted : false , closed : 0 } ) ;
    } ) ;
} ) ;

describe( 'isClosingSwipe' , () =>
{
    test( 'down : far enough, or fast' , () =>
    {
        const down = state => isClosingSwipe( state , { ...LIMITS , direction : 'down' } ) ;

        expect( down( drag( [ 0 , 80 ] , [ 0 , 1 ] ) ) ).toBe( true ) ;
        expect( down( drag( [ 0 , 79 ] , [ 0 , 1 ] ) ) ).toBe( false ) ;
        expect( down( drag( [ 0 , 20 ] , [ 0 , 1 ] , { velocity : [ 0 , 0.6 ] } ) ) ).toBe( true ) ;
        expect( down( drag( [ 0 , 120 ] , [ 0 , -1 ] ) ) ).toBe( false ) ;
        expect( down( drag( [ 0 , -120 ] , [ 0 , -1 ] , { velocity : [ 0 , 2 ] } ) ) ).toBe( false ) ;
        expect( down( drag( [ 0 , 120 ] , [ 0 , 1 ] , { last : false , velocity : [ 0 , 2 ] } ) ) ).toBe( false ) ;
    } ) ;

    test( 'left : far enough, or fast' , () =>
    {
        const left = state => isClosingSwipe( state , { ...LIMITS , direction : 'left' } ) ;

        expect( left( drag( [ -80 , 0 ] , [ -1 , 0 ] ) ) ).toBe( true ) ;
        expect( left( drag( [ -20 , 0 ] , [ -1 , 0 ] , { velocity : [ 0.6 , 0 ] } ) ) ).toBe( true ) ;
        expect( left( drag( [ 120 , 0 ] , [ 1 , 0 ] , { velocity : [ 2 , 0 ] } ) ) ).toBe( false ) ;
    } ) ;

    test( 'never on a travel that still clicks, however fast, and whatever the distance asked for' , () =>
    {
        const quick = { velocity : [ 0 , 3 ] } ;

        const down = ( y , pointerType , threshold = SWIPE_DISTANCE ) => isClosingSwipe( drag( [ 0 , y ] , [ 0 , 1 ] , { ...quick , pointerType } ) , { ...LIMITS , direction : 'down' , threshold } ) ;

        expect( [ 15 , 16 ].map( y => down( y , undefined ) ) ).toEqual( [ false , true ] ) ;
        expect( [ 15 , 16 ].map( y => down( y , undefined , 10 ) ) ).toEqual( [ false , true ] ) ;

        // Without a touch screen, `useDrag` follows the mouse.
        expect( [ 3 , 4 ].map( y => down( y , 'mouse' ) ) ).toEqual( [ false , true ] ) ;
    } ) ;
} ) ;
