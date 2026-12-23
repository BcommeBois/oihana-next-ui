import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import embed from '../../src/@locale/components/embed' ;

import MediaEmbed from '../../src/components/players/MediaEmbed' ;

import { withLocale } from '../support/locale' ;

const FILM = 'https://youtu.be/aqz-KE-bpKQ' ;

const render = element => renderToStaticMarkup( withLocale( { components : { embed : embed.fr } } , element ) ) ;

const textOf = html => html.replace( /<[^>]+>/g , '' ) ;

describe( 'MediaEmbed' , () =>
{
    test( 'before Play : your image, a button, what it means, and nothing asked of the service' , () =>
    {
        const html = render( <MediaEmbed poster="/a.jpg" title="Le port" url={ FILM } /> ) ;

        expect( html ).toMatch( /<img[^>]*src="\/a.jpg"/ ) ;
        expect( html ).toContain( 'aria-label="Lire « Le port » sur YouTube"' ) ;
        expect( textOf( html ) ).toContain( 'vous acceptez que YouTube (Google) dépose des traceurs, y compris publicitaires.' ) ;
        expect( html ).toContain( 'href="https://policies.google.com/privacy"' ) ;
        expect( html ).toContain( 'href="https://www.youtube.com/watch?v=aqz-KE-bpKQ"' ) ;

        expect( html ).not.toContain( '<iframe' ) ;
        expect( html ).not.toContain( 'nocookie' ) ;
        expect( html ).not.toContain( 'ytimg' ) ;
        expect( html ).not.toMatch( /preconnect|prefetch|preload/ ) ;
    } ) ;

    test( 'the button is described by the sentence' , () =>
    {
        const html = render( <MediaEmbed url={ FILM } /> ) ;

        const [ , id ] = /aria-describedby="([^"]+)"/.exec( html ) ;

        expect( html ).toContain( `id="${ id }"` ) ;
        expect( html ).toContain( 'aria-label="Lire sur YouTube"' ) ;
    } ) ;

    test( 'advertising is only said of the services that do it' , () =>
    {
        const text = textOf( render( <MediaEmbed url="https://vimeo.com/76979871" /> ) ) ;

        expect( text ).toContain( 'vous acceptez que Vimeo dépose des traceurs.' ) ;
        expect( text ).not.toContain( 'publicitaires' ) ;
    } ) ;

    test( 'agreed before : no sentence ; refused : no button, only the link' , () =>
    {
        const agreed = render( <MediaEmbed consent url={ FILM } /> ) ;

        expect( agreed ).toContain( '<button' ) ;
        expect( agreed ).not.toContain( 'traceurs' ) ;
        expect( agreed ).not.toContain( 'aria-describedby' ) ;
        expect( agreed ).not.toContain( '<iframe' ) ;

        const refused = render( <MediaEmbed consent={ false } url={ FILM } /> ) ;

        expect( refused ).not.toContain( '<button' ) ;
        expect( textOf( refused ) ).toContain( 'Vous n’avez pas accepté les traceurs de YouTube' ) ;
        expect( refused ).toContain( 'https://www.youtube.com/watch' ) ;
    } ) ;

    test( 'an answer for each service' , () =>
    {
        const consent = service => ( { vimeo : true , youtube : false } )[ service ] ;

        expect( render( <MediaEmbed consent={ consent } url={ FILM } /> ) ).not.toContain( '<button' ) ;
        expect( render( <MediaEmbed consent={ consent } url="https://vimeo.com/76979871" /> ) ).not.toContain( 'traceurs' ) ;
        expect( render( <MediaEmbed consent={ consent } url="https://soundcloud.com/forss/flickermood" /> ) ).toContain( 'traceurs' ) ;
    } ) ;

    test( 'its room : a ratio, that of a Short, the height of a sound' , () =>
    {
        expect( render( <MediaEmbed url={ FILM } /> ) ).toContain( 'aspect-ratio:16/9' ) ;
        expect( render( <MediaEmbed url="https://www.youtube.com/shorts/aqz-KE-bpKQ" /> ) ).toContain( 'aspect-ratio:9/16' ) ;
        expect( render( <MediaEmbed aspectRatio="auto" url={ FILM } /> ) ).not.toContain( 'aspect-ratio' ) ;

        const sound = render( <MediaEmbed url="https://soundcloud.com/forss/flickermood" /> ) ;

        expect( sound ).toContain( 'height:166px' ) ;
        expect( sound ).not.toContain( 'aspect-ratio' ) ;
    } ) ;

    test( 'an address no service knows is a link ; one that is not of the web is nothing' , () =>
    {
        const html = render( <MediaEmbed title="Le site" url="https://example.com/film" /> ) ;

        expect( html ).toMatch( /^<a [^>]*href="https:\/\/example.com\/film"/ ) ;
        expect( textOf( html ) ).toContain( 'Le site' ) ;

        expect( render( <MediaEmbed title="x" url="javascript:alert(1)" /> ) ).toBe( '' ) ;
        expect( render( <MediaEmbed /> ) ).toBe( '' ) ;
    } ) ;

    test( 'in English without a locale' , () =>
    {
        expect( textOf( renderToStaticMarkup( <MediaEmbed url={ FILM } /> ) ) ).toContain( 'By pressing Play, you agree that YouTube (Google) stores trackers' ) ;
    } ) ;
} ) ;
