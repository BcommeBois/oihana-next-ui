import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import readMediaState , { IDLE_MEDIA_STATE } from '../../../src/helpers/players/readMediaState' ;

import { MEDIA_ERRORS } from '../../../src/helpers/players/mediaErrors' ;

import { FakeDocument , FakeMedia , ranges } from '../../support/media' ;

const before = globalThis.document ;

describe( 'readMediaState' , () =>
{
    beforeEach( () =>
    {
        globalThis.document = new FakeDocument() ;
    } ) ;

    afterEach( () =>
    {
        globalThis.document = before ;
    } ) ;

    test( 'without a tag, the idle state' , () =>
    {
        expect( readMediaState( null ) ).toBe( IDLE_MEDIA_STATE ) ;
    } ) ;

    test( 'a tag that loaded nothing reads like the idle state' , () =>
    {
        expect( readMediaState( new FakeMedia() ) ).toEqual( IDLE_MEDIA_STATE ) ;
    } ) ;

    test( 'the duration is a number of seconds, or null' , () =>
    {
        const durationOf = duration => readMediaState( new FakeMedia( { duration } ) ).duration ;

        expect( durationOf( 250 ) ).toBe( 250 ) ;
        expect( durationOf( Number.NaN ) ).toBeNull() ;
        expect( durationOf( Number.POSITIVE_INFINITY ) ).toBeNull() ;
    } ) ;

    test( 'the loaded part is the one that holds the position' , () =>
    {
        const endOf = ( currentTime , ...pairs ) => readMediaState( new FakeMedia( { buffered : ranges( ...pairs ) , currentTime } ) ).bufferedEnd ;

        expect( endOf( 5 ) ).toBe( 5 ) ;
        expect( endOf( 5 , [ 0 , 12 ] ) ).toBe( 12 ) ;
        expect( endOf( 5 , [ 0 , 12 ] , [ 60 , 80 ] ) ).toBe( 12 ) ;
        expect( endOf( 60 , [ 0 , 12 ] , [ 60 , 80 ] ) ).toBe( 80 ) ;
        expect( endOf( 30 , [ 0 , 12 ] , [ 60 , 80 ] ) ).toBe( 30 ) ;
    } ) ;

    test( 'each error has its word, and keeps the message of the browser' , () =>
    {
        const errorOf = error => readMediaState( new FakeMedia( { error } ) ).error ;

        expect( errorOf( { code : 1 , message : '' } ) ).toEqual( { code : MEDIA_ERRORS.ABORTED , detail : '' } ) ;
        expect( errorOf( { code : 2 , message : 'cut' } ) ).toEqual( { code : MEDIA_ERRORS.NETWORK , detail : 'cut' } ) ;
        expect( errorOf( { code : 3 } ) ).toEqual( { code : MEDIA_ERRORS.DECODE , detail : '' } ) ;
        expect( errorOf( { code : 4 } ) ).toEqual( { code : MEDIA_ERRORS.UNSUPPORTED , detail : '' } ) ;
        expect( errorOf( { code : 99 } ).code ).toBe( MEDIA_ERRORS.UNSUPPORTED ) ;
    } ) ;

    test( 'no source that could be read is an error, behind the one of the tag' , () =>
    {
        expect( readMediaState( new FakeMedia() , { noSource : true } ).error.code ).toBe( MEDIA_ERRORS.UNSUPPORTED ) ;
        expect( readMediaState( new FakeMedia( { error : { code : 2 } } ) , { noSource : true } ).error.code ).toBe( MEDIA_ERRORS.NETWORK ) ;
    } ) ;

    test( 'waiting : asked to play, and short of data' , () =>
    {
        const waits = props => readMediaState( new FakeMedia( { paused : false , readyState : 2 , ...props } ) ).waiting ;

        expect( waits( {} ) ).toBe( true ) ;
        expect( waits( { readyState : 0 } ) ).toBe( true ) ;
        expect( waits( { readyState : 3 } ) ).toBe( false ) ;
        expect( waits( { paused : true } ) ).toBe( false ) ;
        expect( waits( { ended : true } ) ).toBe( false ) ;
        expect( waits( { error : { code : 2 } } ) ).toBe( false ) ;
    } ) ;

    test( 'a position asked for too early is shown as the current one' , () =>
    {
        expect( readMediaState( new FakeMedia() , { pending : 42 } ).currentTime ).toBe( 42 ) ;
        expect( readMediaState( new FakeMedia( { currentTime : 7 } ) , { pending : 0 } ).currentTime ).toBe( 0 ) ;
    } ) ;

    test( 'a video goes fullscreen and in picture, a sound does not' , () =>
    {
        const props     = { requestFullscreen : () => {} , requestPictureInPicture : () => {} } ;
        const container = { requestFullscreen : () => {} } ;

        const video = readMediaState( new FakeMedia( props ) , { container } ) ;
        const audio = readMediaState( new FakeMedia( { ...props , tagName : 'AUDIO' } ) , { container } ) ;

        expect( [ video.canFullscreen , video.canPictureInPicture ] ).toEqual( [ true , true ] ) ;
        expect( [ audio.canFullscreen , audio.canPictureInPicture ] ).toEqual( [ false , false ] ) ;
    } ) ;

    test( 'picture in picture : not where the page or the tag forbids it' , () =>
    {
        const props = { requestPictureInPicture : () => {} } ;

        expect( readMediaState( new FakeMedia( { ...props , disablePictureInPicture : true } ) ).canPictureInPicture ).toBe( false ) ;

        document.pictureInPictureEnabled = false ;
        expect( readMediaState( new FakeMedia( props ) ).canPictureInPicture ).toBe( false ) ;
    } ) ;

    test( 'an iPhone : the tag goes fullscreen, its frame does not' , () =>
    {
        document.fullscreenEnabled = false ;

        const container = { requestFullscreen : () => {} } ;

        expect( readMediaState( new FakeMedia() , { container } ).canFullscreen ).toBe( false ) ;
        expect( readMediaState( new FakeMedia( { webkitSupportsFullscreen : true } ) , { container } ).canFullscreen ).toBe( true ) ;
    } ) ;

    test( 'fullscreen is ours, not the one of the application around' , () =>
    {
        const video     = new FakeMedia() ;
        const container = {} ;

        document.fullscreenElement = { name : 'the application' } ;
        expect( readMediaState( video , { container } ).fullscreen ).toBe( false ) ;

        document.fullscreenElement = container ;
        expect( readMediaState( video , { container } ).fullscreen ).toBe( true ) ;

        document.fullscreenElement = video ;
        expect( readMediaState( video ).fullscreen ).toBe( true ) ;
    } ) ;
} ) ;
