import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import createMediaStore from '../../../src/helpers/players/createMediaStore' ;

import { MEDIA_ERRORS }     from '../../../src/helpers/players/mediaErrors' ;
import { MEDIA_EVENTS }     from '../../../src/helpers/players/mediaEvents' ;
import { IDLE_MEDIA_STATE } from '../../../src/helpers/players/readMediaState' ;

import { FakeDocument , FakeMedia , FakeTracks , ranges , refusal , settle , track } from '../../support/media' ;

const before = globalThis.document ;

/** A store on a fake tag, and the number of times its readers were told. */
const follow = ( props = {} , { container , detectVolume = async () => true } = {} ) =>
{
    const element = new FakeMedia( props ) ;
    const store   = createMediaStore( { detectVolume } ) ;
    const told    = { count : 0 } ;

    store.subscribe( () => { told.count += 1 ; } ) ;
    store.attach( element , container ) ;

    return { ...store , element , told } ;
} ;

/** The tag of a video whose duration is known. */
const READY = { duration : 100 , readyState : 4 } ;

beforeEach( () =>
{
    globalThis.document = new FakeDocument() ;
} ) ;

afterEach( () =>
{
    globalThis.document = before ;
} ) ;

describe( 'createMediaStore : event by event' , () =>
{
    // Each event : the tag before, what changes with it, and what the state then says.
    const CASES =
    [
        [ 'loadstart'      , {} , { networkState : 2 , paused : false } , { paused : false , waiting : true } ] ,
        [ 'loadedmetadata' , {} , { duration : 100 , readyState : 1 } , { duration : 100 , ready : true } ] ,
        [ 'durationchange' , READY , { duration : 120 } , { duration : 120 } ] ,
        [ 'loadeddata'     , {} , { duration : 100 , readyState : 2 } , { ready : true } ] ,
        [ 'canplay'        , { ...READY , paused : false , readyState : 2 } , { readyState : 3 } , { waiting : false } ] ,
        [ 'canplaythrough' , { ...READY , paused : false , readyState : 2 } , { readyState : 4 } , { waiting : false } ] ,
        [ 'play'           , READY , { paused : false } , { paused : false } ] ,
        [ 'playing'        , { ...READY , paused : false , readyState : 2 } , { readyState : 4 } , { waiting : false } ] ,
        [ 'pause'          , { ...READY , paused : false } , { paused : true } , { paused : true } ] ,
        [ 'ended'          , { ...READY , paused : false } , { currentTime : 100 , ended : true , paused : true } , { currentTime : 100 , ended : true , paused : true } ] ,
        [ 'waiting'        , { ...READY , paused : false } , { readyState : 2 } , { waiting : true } ] ,
        [ 'stalled'        , { ...READY , paused : false } , { readyState : 2 } , { waiting : true } ] ,
        [ 'suspend'        , READY , { buffered : ranges( [ 0 , 30 ] ) } , { bufferedEnd : 30 } ] ,
        [ 'progress'       , READY , { buffered : ranges( [ 0 , 40 ] ) } , { bufferedEnd : 40 } ] ,
        [ 'seeking'        , { ...READY , paused : false } , { currentTime : 50 , readyState : 1 } , { currentTime : 50 , waiting : true } ] ,
        [ 'seeked'         , { ...READY , paused : false , readyState : 1 } , { currentTime : 50 , readyState : 4 } , { currentTime : 50 , waiting : false } ] ,
        [ 'timeupdate'     , READY , { currentTime : 12.5 } , { currentTime : 12.5 } ] ,
        [ 'volumechange'   , READY , { muted : true , volume : 0.3 } , { muted : true , volume : 0.3 } ] ,
        [ 'ratechange'     , READY , { playbackRate : 1.5 } , { rate : 1.5 } ] ,
        [ 'emptied'        , READY , { duration : Number.NaN , readyState : 0 } , { duration : null , ready : false } ] ,
        [ 'error'          , READY , { error : { code : 2 , message : 'cut' } } , { error : { code : MEDIA_ERRORS.NETWORK , detail : 'cut' } } ] ,
        [ 'webkitbeginfullscreen' , READY , { webkitDisplayingFullscreen : true } , { fullscreen : true } ] ,
        [ 'webkitendfullscreen'   , { ...READY , webkitDisplayingFullscreen : true } , { webkitDisplayingFullscreen : false } , { fullscreen : false } ] ,
    ] ;

    for ( const [ type , props , change , expected ] of CASES )
    {
        test( type , () =>
        {
            const { element , getState , told } = follow( props ) ;

            told.count = 0 ;
            element.emit( type , change ) ;

            expect( getState() ).toMatchObject( expected ) ;
            expect( told.count ).toBe( 1 ) ;
        } ) ;
    }

    test( 'enterpictureinpicture, leavepictureinpicture' , () =>
    {
        const { element , getState } = follow( READY ) ;

        document.pictureInPictureElement = element ;
        element.emit( 'enterpictureinpicture' ) ;
        expect( getState().pictureInPicture ).toBe( true ) ;

        document.pictureInPictureElement = null ;
        element.emit( 'leavepictureinpicture' ) ;
        expect( getState().pictureInPicture ).toBe( false ) ;
    } ) ;

    test( 'every event listened to is tested here' , () =>
    {
        const tested = [ ...CASES.map( ( [ type ] ) => type ) , 'enterpictureinpicture' , 'leavepictureinpicture' ] ;

        expect( tested.sort() ).toEqual( Object.values( MEDIA_EVENTS ).sort() ) ;
    } ) ;

    test( 'an event that changes nothing gives the same object, and tells nobody' , () =>
    {
        const { element , getState , told } = follow( { ...READY , error : { code : 2 , message : 'cut' } } ) ;

        const state = getState() ;

        told.count = 0 ;
        element.emit( 'timeupdate' , { error : { code : 2 , message : 'cut' } } ) ;

        expect( getState() ).toBe( state ) ;
        expect( told.count ).toBe( 0 ) ;
    } ) ;
} ) ;

describe( 'createMediaStore : following a tag' , () =>
{
    test( 'what happened before is read at once' , () =>
    {
        expect( follow( { ...READY , currentTime : 8 , paused : false } ).getState() ).toMatchObject( { currentTime : 8 , duration : 100 , paused : false , ready : true } ) ;
        expect( follow( { error : { code : 4 } } ).getState().error.code ).toBe( MEDIA_ERRORS.UNSUPPORTED ) ;
    } ) ;

    test( 'no readable source : said once it is sure, before or after the listening' , async () =>
    {
        const late = follow( { networkState : 3 } ) ;

        expect( late.getState().error ).toBeNull() ;
        await settle() ;
        expect( late.getState().error.code ).toBe( MEDIA_ERRORS.UNSUPPORTED ) ;

        const live = follow( { networkState : 2 } ) ;

        await settle() ;
        live.element.emit( 'error' , { networkState : 3 } ) ;
        await settle() ;
        expect( live.getState().error.code ).toBe( MEDIA_ERRORS.UNSUPPORTED ) ;

        live.element.emit( 'loadstart' , { networkState : 2 } ) ;
        expect( live.getState().error ).toBeNull() ;
    } ) ;

    test( 'the error of a source, which does not bubble, is caught on the way down' , () =>
    {
        expect( follow().element.captured ).toContain( MEDIA_EVENTS.ERROR ) ;
    } ) ;

    test( 'a source that fails while another is tried is not an error' , async () =>
    {
        const { element , getState } = follow( { networkState : 2 } ) ;

        element.emit( 'error' ) ;
        await settle() ;

        expect( getState().error ).toBeNull() ;
    } ) ;

    test( 'the same tag twice listens once ; another one replaces it' , () =>
    {
        const { attach , element , getState } = follow( READY ) ;

        const count = element.listening.length ;

        attach( element ) ;
        expect( element.listening.length ).toBe( count ) ;

        const other = new FakeMedia( { duration : 7 , readyState : 1 } ) ;

        attach( other ) ;
        expect( element.listening ).toEqual( [] ) ;
        expect( getState().duration ).toBe( 7 ) ;

        element.emit( 'durationchange' , { duration : 55 } ) ;
        expect( getState().duration ).toBe( 7 ) ;
    } ) ;

    test( 'detached : nothing listens any more, the page included, and the state is idle' , async () =>
    {
        const { attach , detach , element , getState } = follow( READY ) ;

        expect( document.listening ).toBe( 2 ) ;

        detach() ;
        await settle() ;

        expect( element.listening ).toEqual( [] ) ;
        expect( document.listening ).toBe( 0 ) ;
        expect( getState() ).toEqual( IDLE_MEDIA_STATE ) ;

        attach( element ) ;
        expect( getState().duration ).toBe( 100 ) ;

        attach( null ) ;
        expect( element.listening ).toEqual( [] ) ;
    } ) ;

    test( 'without a tag, no action does anything, nor throws' , async () =>
    {
        const { actions , getState } = createMediaStore() ;

        for ( const action of Object.values( actions ) )
        {
            await action( 1 ) ;
        }

        expect( await actions.play() ).toBe( false ) ;
        expect( getState() ).toBe( IDLE_MEDIA_STATE ) ;
    } ) ;
} ) ;

describe( 'createMediaStore : playing' , () =>
{
    test( 'play, pause, toggle' , async () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        expect( await actions.play() ).toBe( true ) ;
        expect( getState().paused ).toBe( false ) ;

        actions.toggle() ;
        expect( getState().paused ).toBe( true ) ;

        await actions.toggle() ;
        expect( element.calls ).toEqual( [ 'play' , 'pause' , 'play' ] ) ;
    } ) ;

    test( 'at the end, toggle starts again' , async () =>
    {
        const { actions , element } = follow( { ...READY , ended : true , paused : false } ) ;

        await actions.toggle() ;
        expect( element.calls ).toEqual( [ 'play' ] ) ;
    } ) ;

    test( 'a refusal without a gesture is said, until it plays' , async () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        element.play = () => Promise.reject( refusal( 'NotAllowedError' ) ) ;

        expect( await actions.play() ).toBe( false ) ;
        expect( getState().blocked ).toBe( true ) ;

        element.emit( 'playing' , { paused : false } ) ;
        expect( getState().blocked ).toBe( false ) ;
    } ) ;

    test( 'a play cut by a pause is neither a refusal nor an error' , async () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        element.play = () => Promise.reject( refusal( 'AbortError' ) ) ;

        expect( await actions.play() ).toBe( false ) ;
        expect( getState() ).toMatchObject( { blocked : false , error : null } ) ;
    } ) ;

    test( 'a browser whose play gives no promise' , async () =>
    {
        const { actions , element } = follow( READY ) ;

        element.play = () => undefined ;

        expect( await actions.play() ).toBe( true ) ;
    } ) ;

    test( 'the speed holds when the file is loaded again, and a wrong one is left out' , () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        actions.setRate( 1.5 ) ;
        expect( getState().rate ).toBe( 1.5 ) ;

        element.load() ;
        expect( element.playbackRate ).toBe( 1.5 ) ;

        actions.setRate( 0 ) ;
        actions.setRate( Number.NaN ) ;
        expect( element.playbackRate ).toBe( 1.5 ) ;
    } ) ;

    test( 'a speed the browser does not have leaves the current one' , () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        Object.defineProperty( element , 'playbackRate' , { get : () => 1 , set : () => { throw refusal( 'NotSupportedError' ) ; } } ) ;

        actions.setRate( 100 ) ;
        expect( getState().rate ).toBe( 1 ) ;
        expect( element.defaultPlaybackRate ).toBe( 1 ) ;
    } ) ;

    test( 'retry : back where it was, playing if it was' , () =>
    {
        const { actions , element , getState } = follow( { ...READY , currentTime : 30 , error : { code : 2 } , paused : false } ) ;

        actions.retry() ;

        expect( element.calls ).toEqual( [ 'load' , 'play' ] ) ;
        expect( getState() ).toMatchObject( { currentTime : 30 , error : null } ) ;

        element.emit( 'emptied' ) ;
        element.emit( 'loadedmetadata' , { readyState : 1 } ) ;
        expect( element.currentTime ).toBe( 30 ) ;
    } ) ;

    test( 'retry on a paused tag does not play' , () =>
    {
        const { actions , element } = follow( { error : { code : 4 } } ) ;

        actions.retry() ;
        expect( element.calls ).toEqual( [ 'load' ] ) ;
    } ) ;
} ) ;

describe( 'createMediaStore : the position' , () =>
{
    test( 'kept within the duration' , () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        actions.seek( 40 ) ;
        expect( getState().currentTime ).toBe( 40 ) ;

        actions.skip( 10 ) ;
        expect( element.currentTime ).toBe( 50 ) ;

        actions.skip( -80 ) ;
        expect( element.currentTime ).toBe( 0 ) ;

        actions.seek( 400 ) ;
        expect( element.currentTime ).toBe( 100 ) ;
    } ) ;

    test( 'a value that is not a position is left out' , () =>
    {
        const { actions , element } = follow( { ...READY , currentTime : 5 } ) ;

        actions.seek( Number.NaN ) ;
        actions.seek( Number.POSITIVE_INFINITY ) ;
        actions.seek( undefined ) ;
        expect( element.currentTime ).toBe( 5 ) ;
    } ) ;

    test( 'without a known end, forward is free' , () =>
    {
        const { actions , element } = follow( { duration : Number.POSITIVE_INFINITY , readyState : 4 } ) ;

        actions.seek( 9999 ) ;
        expect( element.currentTime ).toBe( 9999 ) ;
    } ) ;

    test( 'asked too early : kept, the last one wins, applied when the duration is known' , () =>
    {
        const { actions , element , getState } = follow() ;

        actions.seek( 20 ) ;
        actions.seek( 300 ) ;
        expect( element.currentTime ).toBe( 0 ) ;
        expect( getState().currentTime ).toBe( 300 ) ;

        element.emit( 'loadedmetadata' , { duration : 100 , readyState : 1 } ) ;
        expect( element.currentTime ).toBe( 100 ) ;
        expect( getState().currentTime ).toBe( 100 ) ;

        // Applied once : the next file starts from its beginning.
        element.emit( 'loadedmetadata' , { currentTime : 0 } ) ;
        expect( element.currentTime ).toBe( 0 ) ;
    } ) ;
} ) ;

describe( 'createMediaStore : the sound' , () =>
{
    test( 'kept between 0 and 1, and turning it up brings the sound back' , () =>
    {
        const { actions , element } = follow( { ...READY , muted : true } ) ;

        actions.setVolume( 0 ) ;
        expect( [ element.volume , element.muted ] ).toEqual( [ 0 , true ] ) ;

        actions.setVolume( 7 ) ;
        expect( [ element.volume , element.muted ] ).toEqual( [ 1 , false ] ) ;

        actions.setVolume( Number.NaN ) ;
        expect( element.volume ).toBe( 1 ) ;
    } ) ;

    test( 'muted, then not' , () =>
    {
        const { actions , getState } = follow( READY ) ;

        actions.toggleMuted() ;
        expect( getState().muted ).toBe( true ) ;

        actions.toggleMuted() ;
        expect( getState().muted ).toBe( false ) ;
    } ) ;

    test( 'dragged down to silence, the sound comes back at an audible volume' , () =>
    {
        const { actions , element , getState } = follow( { ...READY , volume : 0.8 } ) ;

        for ( const volume of [ 0.6 , 0.05 , 0.01 , 0 ] )
        {
            element.emit( 'volumechange' , { volume } ) ;
        }

        actions.toggleMuted() ;
        expect( getState() ).toMatchObject( { muted : false , volume : 0.6 } ) ;
    } ) ;

    test( 'whether the volume can be set comes a moment later' , async () =>
    {
        const { getState } = follow( READY ) ;

        expect( getState().canSetVolume ).toBe( false ) ;
        await settle() ;
        expect( getState().canSetVolume ).toBe( true ) ;

        const phone = follow( READY , { detectVolume : async () => false } ) ;

        await settle() ;
        expect( phone.getState().canSetVolume ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'createMediaStore : full screen and picture in picture' , () =>
{
    const makeFrame = () =>
    {
        const frame = { requestFullscreen : async () => document.showFullscreen( frame ) } ;
        return frame ;
    } ;

    test( 'the frame goes fullscreen, and leaves' , async () =>
    {
        const { actions , getState } = follow( READY , { container : makeFrame() } ) ;

        actions.toggleFullscreen() ;
        await settle() ;
        expect( getState().fullscreen ).toBe( true ) ;

        actions.toggleFullscreen() ;
        await settle() ;
        expect( getState().fullscreen ).toBe( false ) ;
    } ) ;

    test( 'in an application already fullscreen, ours goes in' , async () =>
    {
        const frame = makeFrame() ;

        document.fullscreenElement = { name : 'the application' } ;

        const { actions , getState } = follow( READY , { container : frame } ) ;

        expect( getState().fullscreen ).toBe( false ) ;

        actions.toggleFullscreen() ;
        await settle() ;
        expect( document.fullscreenElement ).toBe( frame ) ;
    } ) ;

    test( 'a refusal changes nothing' , async () =>
    {
        const { actions , getState } = follow( READY , { container : { requestFullscreen : async () => { throw refusal( 'TypeError' ) ; } } } ) ;

        actions.toggleFullscreen() ;
        await settle() ;
        expect( getState().fullscreen ).toBe( false ) ;
    } ) ;

    test( 'an iPhone : the tag goes, and gets its controls back on the way out' , () =>
    {
        document.fullscreenEnabled = false ;

        const { actions , element , getState } = follow( { ...READY , webkitSupportsFullscreen : true } , { container : makeFrame() } ) ;

        element.webkitEnterFullscreen = () => element.emit( 'webkitbeginfullscreen' , { controls : true , webkitDisplayingFullscreen : true } ) ;
        element.webkitExitFullscreen  = () => element.emit( 'webkitendfullscreen' , { webkitDisplayingFullscreen : false } ) ;

        actions.toggleFullscreen() ;
        expect( getState().fullscreen ).toBe( true ) ;

        actions.toggleFullscreen() ;
        expect( getState().fullscreen ).toBe( false ) ;
        expect( element.controls ).toBe( false ) ;
    } ) ;

    test( 'an iPhone that refuses does not throw' , () =>
    {
        document.fullscreenEnabled = false ;

        const { actions , element , getState } = follow( { ...READY , webkitSupportsFullscreen : true } ) ;

        element.webkitEnterFullscreen = () => { throw refusal( 'InvalidStateError' ) ; } ;

        expect( () => actions.toggleFullscreen() ).not.toThrow() ;
        expect( getState().fullscreen ).toBe( false ) ;
    } ) ;

    test( 'an iPhone in picture in picture is not fullscreen' , () =>
    {
        const { element , getState } = follow( READY ) ;

        element.emit( 'webkitbeginfullscreen' , { webkitDisplayingFullscreen : true , webkitPresentationMode : 'picture-in-picture' } ) ;
        expect( getState().fullscreen ).toBe( false ) ;
    } ) ;

    test( 'a sound has no full screen' , async () =>
    {
        const { actions } = follow( { ...READY , tagName : 'AUDIO' } , { container : makeFrame() } ) ;

        actions.toggleFullscreen() ;
        await settle() ;
        expect( document.fullscreenElement ).toBeNull() ;
    } ) ;

    test( 'another frame, once given, is the one that counts' , () =>
    {
        const { attach , element , getState } = follow( READY ) ;
        const frame = makeFrame() ;

        document.fullscreenElement = frame ;
        attach( element , frame ) ;
        expect( getState().fullscreen ).toBe( true ) ;
    } ) ;

    test( 'picture in picture : in, out, refused' , async () =>
    {
        const { actions , element , getState } = follow( READY ) ;

        element.requestPictureInPicture = async () =>
        {
            document.pictureInPictureElement = element ;
            element.emit( 'enterpictureinpicture' ) ;
        } ;

        await actions.togglePictureInPicture() ;
        expect( getState().pictureInPicture ).toBe( true ) ;

        await actions.togglePictureInPicture() ;
        expect( getState().pictureInPicture ).toBe( false ) ;

        element.requestPictureInPicture = async () => { throw refusal( 'NotAllowedError' ) ; } ;

        await actions.togglePictureInPicture() ;
        expect( getState().pictureInPicture ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'createMediaStore : the captions' , () =>
{
    const french  = () => track( 'Français' , 'fr' ) ;
    const english = () => track( 'English' , 'en' ) ;

    test( 'the list leaves the chapters out, and says which one is shown' , () =>
    {
        const textTracks = new FakeTracks( track( 'Parts' , 'en' , { kind : 'chapters' , mode : 'showing' } ) , french() , english() ) ;

        textTracks[ 2 ].mode = 'showing' ;

        const { getState } = follow( { ...READY , textTracks } ) ;

        expect( getState().captions ).toEqual( [ { label : 'Français' , language : 'fr' } , { label : 'English' , language : 'en' } ] ) ;
        expect( getState().caption ).toBe( 1 ) ;
    } ) ;

    test( 'one at a time, then none' , () =>
    {
        const textTracks = new FakeTracks( french() , english() ) ;

        const { actions , getState } = follow( { ...READY , textTracks } ) ;

        actions.setCaption( 0 ) ;
        actions.setCaption( 1 ) ;

        expect( [ textTracks[ 0 ].mode , textTracks[ 1 ].mode ] ).toEqual( [ 'disabled' , 'showing' ] ) ;
        expect( getState().caption ).toBe( 1 ) ;

        actions.setCaption( null ) ;

        expect( textTracks[ 1 ].mode ).toBe( 'disabled' ) ;
        expect( getState().caption ).toBeNull() ;
    } ) ;

    test( 'toggled, the last one shown comes back ; the first one when there was none' , () =>
    {
        const { actions , getState } = follow( { ...READY , textTracks : new FakeTracks( french() , english() ) } ) ;

        actions.toggleCaptions() ;
        expect( getState().caption ).toBe( 0 ) ;

        actions.setCaption( 1 ) ;
        actions.toggleCaptions() ;
        expect( getState().caption ).toBeNull() ;

        actions.toggleCaptions() ;
        expect( getState().caption ).toBe( 1 ) ;
    } ) ;

    test( 'one added later, or chosen in the menu of the browser, is seen' , () =>
    {
        const textTracks = new FakeTracks() ;

        const { getState } = follow( { ...READY , textTracks } ) ;

        expect( getState().captions ).toHaveLength( 0 ) ;

        textTracks.add( french() ) ;
        expect( getState().captions ).toHaveLength( 1 ) ;

        textTracks[ 0 ].mode = 'showing' ;
        textTracks.dispatchEvent( new Event( 'change' ) ) ;
        expect( getState().caption ).toBe( 0 ) ;
    } ) ;

    test( 'reading the same list again tells nobody' , () =>
    {
        const { element , told } = follow( { ...READY , textTracks : new FakeTracks( french() ) } ) ;

        const count = told.count ;

        element.emit( 'timeupdate' ) ;

        expect( told.count ).toBe( count ) ;
    } ) ;

    test( 'a video without any : nothing to choose, and nothing breaks' , () =>
    {
        const { actions , getState } = follow( READY ) ;

        actions.toggleCaptions() ;

        expect( getState().captions ).toHaveLength( 0 ) ;
        expect( getState().caption ).toBeNull() ;
    } ) ;
} ) ;
