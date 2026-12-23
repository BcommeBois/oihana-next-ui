import { describe , expect , test } from 'bun:test' ;

import playerKeyAction , { PLAYER_KEY_ZONES } from '../../../src/helpers/players/playerKeyAction' ;

/** Something that holds the focus, in a part of the player. */
const target = ( tagName , { type , zone } = {} ) => (
{
    closest : () => ( zone ? { getAttribute : () => zone } : null ) ,
    tagName ,
    type ,
} ) ;

const ROOT   = target( 'SECTION' ) ;
const BUTTON = target( 'BUTTON' ) ;
const TIME   = target( 'INPUT' , { type : 'range' , zone : PLAYER_KEY_ZONES.TIME } ) ;
const VOLUME = target( 'INPUT' , { type : 'range' } ) ;
const MENU   = target( 'BUTTON' , { zone : PLAYER_KEY_ZONES.MENU } ) ;

const press = ( key , on = ROOT , held = {} ) => playerKeyAction( { key , target : on , ...held } ) ;

describe( 'playerKeyAction' , () =>
{
    test.each(
    [
        [ ' '          , { action : 'play' } ] ,
        [ 'k'          , { action : 'play' } ] ,
        [ 'K'          , { action : 'play' } ] ,
        [ 'ArrowLeft'  , { action : 'skip' , value : -5 } ] ,
        [ 'ArrowRight' , { action : 'skip' , value : 5 } ] ,
        [ 'j'          , { action : 'skip' , value : -10 } ] ,
        [ 'l'          , { action : 'skip' , value : 10 } ] ,
        [ 'ArrowUp'    , { action : 'volume' , value : 0.1 } ] ,
        [ 'ArrowDown'  , { action : 'volume' , value : -0.1 } ] ,
        [ 'm'          , { action : 'muted' } ] ,
        [ 'f'          , { action : 'fullscreen' } ] ,
        [ 'c'          , { action : 'captions' } ] ,
        [ '0'          , { action : 'seek' , value : 0 } ] ,
        [ '7'          , { action : 'seek' , value : 0.7 } ] ,
        [ 'Home'       , { action : 'seek' , value : 0 } ] ,
        [ 'End'        , { action : 'seek' , value : 1 } ] ,
        [ 'Enter'      , null ] ,
        [ 'Tab'        , null ] ,
        [ 'Escape'     , null ] ,
        [ 'x'          , null ] ,
    ] )( '%p on the player' , ( key , action ) =>
    {
        expect( press( key ) ).toEqual( action ) ;
    } ) ;

    test( 'on a button, Space and Enter press it ; the other keys are the player’s' , () =>
    {
        expect( press( ' ' , BUTTON ) ).toBeNull() ;
        expect( press( 'Enter' , BUTTON ) ).toBeNull() ;
        expect( press( ' ' , target( 'A' ) ) ).toBeNull() ;
        expect( press( 'ArrowRight' , BUTTON ) ).toEqual( { action : 'skip' , value : 5 } ) ;
        expect( press( 'k' , BUTTON ) ).toEqual( { action : 'play' } ) ;
    } ) ;

    test( 'on the time slider, the four arrows move the time' , () =>
    {
        expect( press( 'ArrowRight' , TIME ) ).toEqual( { action : 'skip' , value : 5 } ) ;
        expect( press( 'ArrowUp' , TIME ) ).toEqual( { action : 'skip' , value : 5 } ) ;
        expect( press( 'ArrowDown' , TIME ) ).toEqual( { action : 'skip' , value : -5 } ) ;
        expect( press( ' ' , TIME ) ).toEqual( { action : 'play' } ) ;
    } ) ;

    test( 'on the volume slider and in a menu, the arrows and the ends stay there' , () =>
    {
        for ( const key of [ 'ArrowDown' , 'ArrowLeft' , 'ArrowRight' , 'ArrowUp' , 'End' , 'Home' ] )
        {
            expect( press( key , VOLUME ) ).toBeNull() ;
            expect( press( key , MENU ) ).toBeNull() ;
        }

        expect( press( 'm' , VOLUME ) ).toEqual( { action : 'muted' } ) ;
    } ) ;

    test( 'with Ctrl, Alt or ⌘, and in a field, the key is not for the player' , () =>
    {
        expect( press( 'f' , ROOT , { ctrlKey : true } ) ).toBeNull() ;
        expect( press( 'f' , ROOT , { metaKey : true } ) ).toBeNull() ;
        expect( press( 'ArrowLeft' , ROOT , { altKey : true } ) ).toBeNull() ;
        expect( press( 'k' , target( 'INPUT' , { type : 'text' } ) ) ).toBeNull() ;
    } ) ;
} ) ;
