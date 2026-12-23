import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import createMediaStore from '../../../src/helpers/players/createMediaStore' ;
import createPlayback   from '../../../src/helpers/players/createPlayback' ;

import { FakeDocument , FakeMedia } from '../../support/media' ;

const before = globalThis.document ;

const READY = { duration : 100 , readyState : 4 } ;

beforeEach( () =>
{
    globalThis.document = new FakeDocument() ;
} ) ;

afterEach( () =>
{
    globalThis.document = before ;
} ) ;

/** Players that share a turn : `[ exclusive , props of the tag ]` each. */
const players = ( ...given ) =>
{
    const playback = createPlayback() ;

    return given.map( ( [ exclusive , props ] ) =>
    {
        const element = new FakeMedia( { ...READY , ...props } ) ;
        const store   = createMediaStore( { detectVolume : async () => true , playback } ) ;

        store.attach( element , null , exclusive ) ;

        return { ...store , element } ;
    } ) ;
} ;

describe( 'one player at a time' , () =>
{
    test( 'the one that starts pauses the other, which keeps its position' , async () =>
    {
        const [ first , second ] = players( [ true , { currentTime : 12 } ] , [ true , { tagName : 'AUDIO' } ] ) ;

        await first.actions.play() ;
        await second.actions.play() ;

        expect( first.getState() ).toMatchObject( { currentTime : 12 , paused : true } ) ;
        expect( second.getState().paused ).toBe( false ) ;

        await first.actions.play() ;

        expect( first.getState().paused ).toBe( false ) ;
        expect( second.getState().paused ).toBe( true ) ;
    } ) ;

    test( 'started by the browser itself, it counts as well' , async () =>
    {
        const [ first , second ] = players( [ true ] , [ true ] ) ;

        await first.actions.play() ;
        second.element.emit( 'play' , { paused : false } ) ;

        expect( first.element.paused ).toBe( true ) ;
    } ) ;

    test( 'one that is not exclusive pauses nobody, and nobody pauses it' , async () =>
    {
        const [ first , free , second ] = players( [ true ] , [ false ] , [ true ] ) ;

        await first.actions.play() ;
        await free.actions.play() ;

        expect( first.element.paused ).toBe( false ) ;

        await second.actions.play() ;

        expect( first.element.paused ).toBe( true ) ;
        expect( free.element.paused ).toBe( false ) ;
    } ) ;

    test( 'already playing when it is followed, it takes its turn' , async () =>
    {
        const [ first , second ] = players( [ true , { paused : false } ] , [ true ] ) ;

        await second.actions.play() ;

        expect( first.element.paused ).toBe( true ) ;
    } ) ;

    test( 'one that stopped, or went away, is not paused again' , async () =>
    {
        const [ first , second , third ] = players( [ true ] , [ true ] , [ true ] ) ;

        await first.actions.play() ;
        first.actions.pause() ;
        await second.actions.play() ;

        expect( first.element.calls ).toEqual( [ 'play' , 'pause' ] ) ;

        second.detach() ;
        await third.actions.play() ;

        expect( second.element.calls ).not.toContain( 'pause' ) ;
    } ) ;

    test( 'the choice can change while it plays' , async () =>
    {
        const [ first , second ] = players( [ true ] , [ false ] ) ;

        await first.actions.play() ;
        await second.actions.play() ;

        second.attach( second.element , null , true ) ;

        expect( first.element.paused ).toBe( true ) ;

        second.attach( second.element , null , false ) ;
        await first.actions.play() ;

        expect( second.element.paused ).toBe( false ) ;
    } ) ;
} ) ;
