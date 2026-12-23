import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import player from '../../src/@locale/components/player' ;

import AudioPlayer from '../../src/components/players/AudioPlayer' ;

import MediaButton from '../../src/components/players/controls/MediaButton' ;

import { withLocale } from '../support/locale' ;

const render = element => renderToStaticMarkup( element ) ;

const textOf = html => html.replace( /<[^>]+>/g , '' ) ;

describe( 'AudioPlayer' , () =>
{
    test( 'the tag, its name, and what is shown of it' , () =>
    {
        const html = render( <AudioPlayer artwork="/a.jpg" description="Field recording" src="/a.mp3" title="Harbour" /> ) ;

        expect( html ).toMatch( /<audio[^>]*preload="metadata"[^>]*src="\/a.mp3"/ ) ;
        expect( html ).toContain( 'aria-label="Harbour"' ) ;
        expect( html ).toMatch( /<img[^>]*src="\/a.jpg"/ ) ;
        expect( textOf( html ) ).toContain( 'Harbour' ) ;
        expect( textOf( html ) ).toContain( 'Field recording' ) ;
    } ) ;

    test( 'several formats : one source each, and no address on the tag' , () =>
    {
        const html = render( <AudioPlayer src={ [ { src : '/a.ogg' , type : 'audio/ogg' } , { src : '/a.mp3' , type : 'audio/mpeg' } ] } /> ) ;

        expect( html.match( /<source /g ) ).toHaveLength( 2 ) ;
        expect( html ).not.toMatch( /<audio[^>]* src=/ ) ;
    } ) ;

    test( 'the controls, in the language of the page, and none that needs an image' , () =>
    {
        const html = render( withLocale( { components : { player : player.fr } } , <AudioPlayer src="/a.mp3" /> ) ) ;

        expect( html ).toContain( 'aria-label="Lecteur"' ) ;
        expect( html ).toContain( 'aria-label="Lecture"' ) ;
        expect( html ).toContain( 'aria-label="Position"' ) ;
        expect( html ).toContain( 'aria-label="Couper le son"' ) ;
        expect( html ).toMatch( /aria-label="Vitesse/ ) ;
        expect( html ).not.toContain( 'Plein écran' ) ;
    } ) ;

    test( 'controls taken away, one by one, or all but the play button' , () =>
    {
        const some = render( <AudioPlayer controls={ { rate : false } } src="/a.mp3" /> ) ;

        expect( some ).not.toContain( 'Speed' ) ;
        expect( some ).toContain( 'aria-label="Mute"' ) ;

        const none = render( <AudioPlayer controls={ false } src="/a.mp3" /> ) ;

        expect( none.match( /<button/g ) ).toHaveLength( 1 ) ;
        expect( none ).toContain( 'aria-label="Play"' ) ;
        expect( none ).not.toContain( 'type="range"' ) ;
    } ) ;

    test( 'a duration given : shown, and the time bar works before anything is loaded' , () =>
    {
        expect( render( <AudioPlayer src="/a.mp3" /> ) ).toContain( 'disabled=""' ) ;

        const html = render( <AudioPlayer duration={ 33 } src="/a.mp3" /> ) ;

        expect( textOf( html ) ).toContain( '0:00 / 0:33' ) ;
        expect( html ).not.toContain( 'disabled=""' ) ;
    } ) ;
} ) ;

describe( 'AudioPlayer : one row of a list' , () =>
{
    const html = render( <AudioPlayer actions={ <MediaButton as="a" href="/a.mp3" label="Download" /> } compact src="/a.mp3" title="Harbour" /> ) ;

    test( 'nothing is asked of the server before the first play' , () =>
    {
        expect( html ).toContain( 'preload="none"' ) ;
    } ) ;

    test( 'a group with its name, which is not a landmark and takes no focus' , () =>
    {
        expect( html ).toMatch( /<div aria-label="Harbour"[^>]*role="group"/ ) ;
        expect( html ).not.toContain( '<section' ) ;
        expect( html ).not.toContain( 'tabindex' ) ;
        expect( textOf( html ) ).not.toContain( 'Harbour' ) ;
    } ) ;

    test( 'the play button, the time bar, and the buttons of the host' , () =>
    {
        expect( html.match( /<button/g ) ).toHaveLength( 1 ) ;
        expect( html ).toContain( 'aria-label="Position"' ) ;
        expect( html ).toContain( 'aria-label="Download"' ) ;
        expect( html ).not.toContain( 'aria-label="Mute"' ) ;
    } ) ;

    test( 'the waveform given takes the place of the bar, the slider staying there for the keyboard' , () =>
    {
        const html = render( <AudioPlayer duration={ 33 } peaks={ [ 0.2 , 1 , 0.5 ] } src="/a.mp3" /> ) ;

        expect( html ).toContain( 'viewBox="0 0 48 100"' ) ;
        expect( html ).toContain( 'clip-path:inset(0 100.00% 0 0)' ) ;
        expect( html ).toMatch( /<input[^>]*type="range"[^>]*aria-label="Position"|<input[^>]*aria-label="Position"[^>]*type="range"/ ) ;
        expect( html ).not.toContain( 'bg-current/25' ) ;

        expect( render( <AudioPlayer compact peaks={ [ 1 ] } src="/a.mp3" /> ) ).toContain( 'viewBox="0 0 48 100"' ) ;
    } ) ;

    test( 'a waveform to work out : the bar until then, at the same height ; without either, nothing changes' , () =>
    {
        const asked = render( <AudioPlayer src="/a.mp3" waveform /> ) ;

        expect( asked ).toContain( 'bg-current/25' ) ;
        expect( asked ).toContain( 'h-12' ) ;

        const plain = render( <AudioPlayer peaks={ [] } src="/a.mp3" /> ) ;

        expect( plain ).toContain( 'bg-current/25' ) ;
        expect( plain ).not.toContain( 'h-12' ) ;
    } ) ;
} ) ;
