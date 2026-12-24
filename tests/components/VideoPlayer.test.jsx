import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import player from '../../src/@locale/components/player' ;

import VideoPlayer from '../../src/components/players/VideoPlayer' ;

import VideoPlayerModal , { VIDEO_PLAYER_PRESENTATIONS } from '../../src/components/players/VideoPlayerModal' ;

import MediaButton           from '../../src/components/players/controls/MediaButton' ;
import MediaCaptionsMenu     from '../../src/components/players/controls/MediaCaptionsMenu' ;
import MediaFullscreenButton from '../../src/components/players/controls/MediaFullscreenButton' ;
import MediaPipButton        from '../../src/components/players/controls/MediaPipButton' ;
import MediaPlayButton       from '../../src/components/players/controls/MediaPlayButton' ;
import MediaRateMenu         from '../../src/components/players/controls/MediaRateMenu' ;
import MediaTime             from '../../src/components/players/controls/MediaTime' ;
import MediaTimeSlider       from '../../src/components/players/controls/MediaTimeSlider' ;
import MediaVolume           from '../../src/components/players/controls/MediaVolume' ;

import { findElement , runHook } from '../support/hook' ;

import { IDLE_MEDIA_STATE } from '../../src/helpers/players/readMediaState' ;

import { withLocale } from '../support/locale' ;

const media = ( props = {} ) => ( { ...IDLE_MEDIA_STATE , ...props } ) ;

const inFrench = element => renderToStaticMarkup( withLocale( { components : { player : player.fr } } , element ) ) ;

describe( 'VideoPlayer' , () =>
{
    test( 'the tag : its address, its poster, its captions, in the page on an iPhone' , () =>
    {
        const html = renderToStaticMarkup(
            <VideoPlayer
                poster = "/a.jpg"
                src    = "/a.mp4"
                title  = "Harbour"
                tracks = { [ { default : true , label : 'English' , src : '/a.vtt' , srcLang : 'en' } ] }
            />
        ) ;

        expect( html ).toContain( 'aria-label="Harbour"' ) ;
        expect( html ).toContain( 'src="/a.mp4"' ) ;
        expect( html ).toContain( 'poster="/a.jpg"' ) ;
        expect( html ).toContain( 'preload="metadata"' ) ;
        expect( html ).toMatch( /playsinline/i ) ;
        expect( html ).toMatch( /<track[^>]*label="English"[^>]*src="\/a.vtt"[^>]*srcLang="en"/i ) ;
        expect( html ).toMatch( /aspect-ratio:\s*16\s*\/\s*9/ ) ;
    } ) ;

    test( 'several formats : one source each, and no address on the tag' , () =>
    {
        const html = renderToStaticMarkup( <VideoPlayer src={ [ { src : '/a.webm' , type : 'video/webm' } , { src : '/a.mp4' , type : 'video/mp4' } ] } /> ) ;

        expect( html.match( /<source /g ) ).toHaveLength( 2 ) ;
        expect( html ).not.toMatch( /<video[^>]* src=/ ) ;
    } ) ;

    test( 'every control has a name, in the language of the page' , () =>
    {
        const html = inFrench( <VideoPlayer src="/a.mp4" /> ) ;

        expect( html ).toContain( 'aria-label="Lecteur"' ) ;
        expect( html ).toContain( 'aria-label="Lecture"' ) ;
        expect( html ).toContain( 'aria-label="Position"' ) ;
        expect( html ).toContain( 'aria-label="Couper le son"' ) ;
        expect( html ).toMatch( /aria-label="Vitesse/ ) ;
    } ) ;

    test( 'without a bundle, the names are in English' , () =>
    {
        const html = renderToStaticMarkup( <VideoPlayer src="/a.mp4" /> ) ;

        expect( html ).toContain( 'aria-label="Player"' ) ;
        expect( html ).toContain( 'aria-label="Mute"' ) ;
    } ) ;

    test( 'controls taken away, one by one or all of them' , () =>
    {
        const some = renderToStaticMarkup( <VideoPlayer controls={ { rate : false , time : false } } src="/a.mp4" /> ) ;

        expect( some ).not.toContain( 'Speed' ) ;
        expect( some ).not.toContain( 'Position' ) ;
        expect( some ).toContain( 'aria-label="Mute"' ) ;

        const none = renderToStaticMarkup( <VideoPlayer controls={ false } src="/a.mp4" /> ) ;

        expect( none ).not.toContain( '<button' ) ;
        expect( none ).not.toContain( 'tabindex' ) ;
        expect( none ).toContain( '<video' ) ;
    } ) ;

    test( 'a duration given : shown, the time bar works, and the browser is asked for nothing' , () =>
    {
        const draw = duration => renderToStaticMarkup( <VideoPlayer duration={ duration } preload="none" src="/a.mp4" /> ) ;

        const html = draw( 33 ) ;

        expect( html.replace( /<[^>]+>/g , '' ) ).toContain( '0:00 / 0:33' ) ;
        expect( html ).toMatch( /<input[^>]*max="33"/ ) ;
        expect( html ).not.toMatch( /<input[^>]*aria-label="Position"[^>]*disabled/ ) ;
        expect( html ).toContain( 'preload="none"' ) ;
        expect( html ).not.toMatch( /<video[^>]* duration=/ ) ;

        for ( const wrong of [ undefined , null , 0 , -1 , Number.NaN , 'x' ] )
        {
            expect( draw( wrong ) ).toBe( renderToStaticMarkup( <VideoPlayer preload="none" src="/a.mp4" /> ) ) ;
        }
    } ) ;

    test( 'the buttons of the host are among the others' , () =>
    {
        const html = renderToStaticMarkup( <VideoPlayer actions={ <MediaButton as="a" download href="/a.mp4" label="Download" /> } src="/a.mp4" /> ) ;

        expect( html ).toMatch( /<a[^>]*href="\/a.mp4"/ ) ;
        expect( html ).toContain( 'aria-label="Download"' ) ;
    } ) ;
} ) ;

describe( 'VideoPlayer : behind a page' , () =>
{
    const html = renderToStaticMarkup( <VideoPlayer background src="/a.mp4" /> ) ;

    test( 'silent, in a loop, filling its parent' , () =>
    {
        expect( html ).toMatch( /<video[^>]* loop=""/ ) ;
        expect( html ).toMatch( /<video[^>]* muted=""/ ) ;
        expect( html ).toContain( 'object-cover' ) ;
        expect( html ).toContain( 'absolute inset-0 overflow-hidden' ) ;
        expect( html ).not.toContain( 'aspect-ratio:16' ) ;
    } ) ;

    test( 'a decoration : no name, no focus, and one button, to pause' , () =>
    {
        expect( html ).toMatch( /<video[^>]* aria-hidden="true"/ ) ;
        expect( html ).not.toContain( 'aria-label="Player"' ) ;
        expect( html ).not.toContain( 'tabindex' ) ;
        expect( html.match( /<button/g ) ).toHaveLength( 1 ) ;
        expect( html ).toContain( 'aria-label="Play"' ) ;
    } ) ;

    test( 'it does not say it starts by itself : the browser would not ask about the motion' , () =>
    {
        expect( html ).not.toMatch( /autoplay/i ) ;
    } ) ;

    test( 'without controls, no button at all' , () =>
    {
        expect( renderToStaticMarkup( <VideoPlayer background controls={ false } src="/a.mp4" /> ) ).not.toContain( '<button' ) ;
    } ) ;
} ) ;

describe( 'VideoPlayerModal' , () =>
{
    test.each( Object.values( VIDEO_PLAYER_PRESENTATIONS ) )( '%p : a dialog with its title, and no video while it is closed' , presentation =>
    {
        const html = renderToStaticMarkup( <VideoPlayerModal poster="/a.jpg" presentation={ presentation } src="/a.mp4" title="Harbour" /> ) ;

        expect( html ).toContain( '<dialog' ) ;
        expect( html ).toContain( 'Harbour' ) ;
        expect( html ).not.toContain( '<video' ) ;
        expect( html ).not.toContain( '/a.mp4' ) ;
        expect( html ).not.toContain( '/a.jpg' ) ;
    } ) ;

    test( 'the duration reaches the player' , () =>
    {
        const { current } = runHook( () => VideoPlayerModal( { duration : 33 , src : '/a.mp4' } ) ) ;

        expect( findElement( current , ( { props } ) => props.duration === 33 && props.src === '/a.mp4' ) ).not.toBeNull() ;
    } ) ;

    test( 'the frame has the shape of the video in the middle of the screen only' , () =>
    {
        const frame = 'aspect-(--player-ratio)' ;

        expect( renderToStaticMarkup( <VideoPlayerModal aspectRatio="4/3" src="/a.mp4" /> ) ).toContain( `sm:${ frame }` ) ;
        expect( renderToStaticMarkup( <VideoPlayerModal aspectRatio="4/3" src="/a.mp4" /> ) ).toContain( '--player-ratio:4/3' ) ;
        expect( renderToStaticMarkup( <VideoPlayerModal presentation="fullscreen" src="/a.mp4" /> ) ).not.toContain( frame ) ;
        expect( renderToStaticMarkup( <VideoPlayerModal presentation="panel" src="/a.mp4" /> ) ).not.toContain( frame ) ;
    } ) ;
} ) ;

describe( 'the controls of a player' , () =>
{
    test( 'play, pause, replay' , () =>
    {
        expect( renderToStaticMarkup( <MediaPlayButton media={ media() } /> ) ).toContain( 'aria-label="Play"' ) ;
        expect( renderToStaticMarkup( <MediaPlayButton media={ media( { paused : false } ) } /> ) ).toContain( 'aria-label="Pause"' ) ;
        expect( renderToStaticMarkup( <MediaPlayButton media={ media( { ended : true } ) } /> ) ).toContain( 'aria-label="Replay"' ) ;
    } ) ;

    test( 'the time slider says the time in words, and is off without a duration' , () =>
    {
        const html = renderToStaticMarkup( <MediaTimeSlider media={ media( { bufferedEnd : 50 , currentTime : 83 , duration : 100 } ) } /> ).replace( /\u00a0/g , ' ' ) ;

        expect( html ).toContain( 'aria-valuetext="1 minute 23 seconds of 1 minute 40 seconds"' ) ;
        expect( html ).toContain( 'width:50%' ) ;
        expect( html ).not.toContain( 'disabled=""' ) ;

        expect( renderToStaticMarkup( <MediaTimeSlider media={ media() } /> ) ).toContain( 'disabled=""' ) ;
    } ) ;

    test( 'the position and the duration' , () =>
    {
        const html = renderToStaticMarkup( <MediaTime media={ media( { currentTime : 12 , duration : 33 } ) } /> ) ;

        expect( html.replace( /<[^>]+>/g , '' ) ).toBe( '0:12 / 0:33' ) ;
    } ) ;

    test( 'the volume : no slider where it cannot be set, « Unmute » at zero' , () =>
    {
        expect( renderToStaticMarkup( <MediaVolume media={ media() } /> ) ).not.toContain( 'type="range"' ) ;

        const html = renderToStaticMarkup( <MediaVolume media={ media( { canSetVolume : true , volume : 0 } ) } /> ) ;

        expect( html ).toContain( 'type="range"' ) ;
        expect( html ).toContain( 'aria-label="Unmute"' ) ;
    } ) ;

    test( 'the knob of the volume shows on a white slider, whatever the theme' , () =>
    {
        expect( renderToStaticMarkup( <VideoPlayer src="/a.mp4" /> ) ).toContain( '[--player-thumb:black]' ) ;
        expect( renderToStaticMarkup( <MediaVolume media={ media( { canSetVolume : true } ) } /> ) ).toContain( '[--range-thumb:var(--player-thumb,var(--color-base-100))]' ) ;
    } ) ;

    test( 'the speed is written on its button' , () =>
    {
        expect( renderToStaticMarkup( <MediaRateMenu media={ media( { rate : 1.5 } ) } /> ) ).toContain( '1.5×' ) ;
    } ) ;

    test( 'what is of no use here is not drawn' , () =>
    {
        expect( renderToStaticMarkup( <MediaCaptionsMenu media={ media() } /> ) ).toBe( '' ) ;
        expect( renderToStaticMarkup( <MediaPipButton media={ media() } /> ) ).toBe( '' ) ;
        expect( renderToStaticMarkup( <MediaFullscreenButton media={ media() } /> ) ).toBe( '' ) ;

        expect( renderToStaticMarkup( <MediaCaptionsMenu media={ media( { captions : [ { label : 'English' , language : 'en' } ] } ) } /> ) ).toContain( 'aria-label="Captions"' ) ;
        expect( renderToStaticMarkup( <MediaPipButton media={ media( { canPictureInPicture : true } ) } /> ) ).toContain( 'aria-label="Picture in picture"' ) ;
        expect( renderToStaticMarkup( <MediaFullscreenButton media={ media( { canFullscreen : true , fullscreen : true } ) } /> ) ).toContain( 'aria-label="Leave full screen"' ) ;
    } ) ;
} ) ;
