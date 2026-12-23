import { describe , expect , test } from 'bun:test' ;

import handlePlayerKey from '../../../src/helpers/players/handlePlayerKey' ;

import { PLAYER_ACTIONS , PLAYER_KEY_ZONES } from '../../../src/helpers/players/playerKeyAction' ;

/** A player that writes down what it is asked. */
const player = ( state = {} ) =>
{
    const asked = [] ;

    const note = name => ( ...values ) => asked.push( [ name , ...values ] ) ;

    return {
        asked ,
        duration         : 200 ,
        muted            : false ,
        seek             : note( 'seek' ) ,
        setVolume        : note( 'setVolume' ) ,
        skip             : note( 'skip' ) ,
        toggle           : note( 'toggle' ) ,
        toggleFullscreen : note( 'toggleFullscreen' ) ,
        volume           : 0.5 ,
        ...state ,
    } ;
} ;

const press = ( key , { zone , ...props } = {} ) =>
{
    const event =
    {
        defaultPrevented : false ,
        key ,
        preventDefault   : () => { event.defaultPrevented = true ; } ,
        repeat           : false ,
        target           : { closest : () => ( zone ? { getAttribute : () => zone } : null ) , tagName : zone ? 'INPUT' : 'SECTION' , type : zone ? 'range' : undefined } ,
        ...props ,
    } ;

    return event ;
} ;

describe( 'handlePlayerKey' , () =>
{
    test( 'does what the key asks, and keeps it from the page' , () =>
    {
        const media = player() ;
        const event = press( '5' ) ;

        expect( handlePlayerKey( event , media ) ).toBe( true ) ;
        expect( media.asked ).toEqual( [ [ 'seek' , 100 ] ] ) ;
        expect( event.defaultPrevented ).toBe( true ) ;
    } ) ;

    test( 'a key on the time slider is answered once, by the slider or by the player around it' , () =>
    {
        const media = player() ;
        const event = press( 'ArrowRight' , { zone : PLAYER_KEY_ZONES.TIME } ) ;

        handlePlayerKey( event , media ) ;
        handlePlayerKey( event , media ) ;

        expect( media.asked ).toEqual( [ [ 'skip' , 5 ] ] ) ;
    } ) ;

    test( 'held down, it goes on skipping, and does not play and pause in turn' , () =>
    {
        const media = player() ;

        handlePlayerKey( press( 'ArrowRight' , { repeat : true } ) , media ) ;
        handlePlayerKey( press( 'k' , { repeat : true } ) , media ) ;

        expect( media.asked ).toEqual( [ [ 'skip' , 5 ] ] ) ;
    } ) ;

    test( 'the keys of what a player does not have stay the browser\'s' , () =>
    {
        const media = player() ;
        const event = press( 'f' ) ;

        expect( handlePlayerKey( event , media , { except : [ PLAYER_ACTIONS.FULLSCREEN ] } ) ).toBe( false ) ;
        expect( media.asked ).toEqual( [] ) ;
        expect( event.defaultPrevented ).toBe( false ) ;
    } ) ;

    test( 'a tenth of an unknown duration goes nowhere, and the volume starts from silence when muted' , () =>
    {
        const media = player( { duration : null , muted : true } ) ;

        handlePlayerKey( press( '5' ) , media ) ;
        handlePlayerKey( press( 'ArrowUp' ) , media ) ;

        expect( media.asked ).toEqual( [ [ 'setVolume' , 0.1 ] ] ) ;
    } ) ;
} ) ;
