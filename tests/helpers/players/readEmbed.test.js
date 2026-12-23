import { describe , expect , test } from 'bun:test' ;

import embedAddress from '../../../src/helpers/players/embedAddress' ;
import readEmbed    from '../../../src/helpers/players/readEmbed' ;

import { DAILYMOTION , EMBED_ORIGINS , EMBED_SERVICES , YOUTUBE } from '../../../src/helpers/players/embedServices' ;

const ID = 'aqz-KE-bpKQ' ;

const LIST = 'PLBCF2DAC6FFB574DE' ;

const partsOf = ( address , options ) =>
{
    const { id , key , list , player , service , start } = readEmbed( address , options ) ?? {} ;

    return JSON.parse( JSON.stringify( { id , key , list , player , service , start } ) ) ;
} ;

const frameOf = ( address , options ) => embedAddress( readEmbed( address , options ) , options ) ;

describe( 'readEmbed' , () =>
{
    test( 'YouTube : every address of a video' , () =>
    {
        for ( const address of
        [
            `https://www.youtube.com/watch?v=${ ID }` ,
            `https://youtube.com/watch?app=desktop&v=${ ID }&feature=share` ,
            `https://m.youtube.com/watch?v=${ ID }` ,
            `https://music.youtube.com/watch?v=${ ID }` ,
            `https://youtu.be/${ ID }?si=abc` ,
            `https://www.youtube.com/shorts/${ ID }` ,
            `https://www.youtube.com/live/${ ID }` ,
            `https://www.youtube.com/embed/${ ID }?rel=0` ,
            `https://www.youtube-nocookie.com/embed/${ ID }` ,
            `  https://youtu.be/${ ID }  ` ,
        ] )
        {
            expect( partsOf( address ) ).toEqual( { id : ID , service : 'youtube' } ) ;
        }
    } ) ;

    test( 'YouTube : where it starts, a list, a Short' , () =>
    {
        expect( partsOf( `https://youtu.be/${ ID }?t=90` ).start ).toBe( 90 ) ;
        expect( partsOf( `https://youtu.be/${ ID }?t=1m30s` ).start ).toBe( 90 ) ;
        expect( partsOf( `https://www.youtube.com/embed/${ ID }?start=12` ).start ).toBe( 12 ) ;
        expect( partsOf( `https://youtu.be/${ ID }?t=soon` ).start ).toBeUndefined() ;

        expect( partsOf( `https://www.youtube.com/playlist?list=${ LIST }` ) ).toEqual( { list : LIST , service : 'youtube' } ) ;
        expect( partsOf( `https://www.youtube.com/embed/videoseries?list=${ LIST }` ) ).toEqual( { list : LIST , service : 'youtube' } ) ;
        expect( partsOf( `https://www.youtube.com/watch?v=${ ID }&list=${ LIST }` ) ).toEqual( { id : ID , list : LIST , service : 'youtube' } ) ;

        expect( readEmbed( `https://www.youtube.com/shorts/${ ID }` ).aspectRatio ).toBe( '9/16' ) ;
        expect( readEmbed( `https://youtu.be/${ ID }` ).aspectRatio ).toBeUndefined() ;
    } ) ;

    test( 'Vimeo : a page, a channel, an unlisted video, the player' , () =>
    {
        expect( partsOf( 'https://vimeo.com/76979871' ) ).toEqual( { id : '76979871' , service : 'vimeo' } ) ;
        expect( partsOf( 'https://vimeo.com/76979871/8272103f6e#t=1m30s' ) ).toEqual( { id : '76979871' , key : '8272103f6e' , service : 'vimeo' , start : 90 } ) ;
        expect( partsOf( 'https://vimeo.com/channels/staffpicks/76979871' ).id ).toBe( '76979871' ) ;
        expect( partsOf( 'https://vimeo.com/groups/motion/videos/76979871' ).id ).toBe( '76979871' ) ;
        expect( partsOf( 'https://vimeo.com/showcase/123/video/76979871' ).id ).toBe( '76979871' ) ;
        expect( partsOf( 'https://player.vimeo.com/video/76979871?h=8272103f6e' ).key ).toBe( '8272103f6e' ) ;

        expect( readEmbed( 'https://vimeo.com/about' ) ).toBeNull() ;
    } ) ;

    test( 'SoundCloud : a track, a set, a secret, the player ; not a profile' , () =>
    {
        const track = readEmbed( 'https://soundcloud.com/forss/flickermood?utm_source=x' ) ;

        expect( track ).toMatchObject( { height : 166 , kind : 'audio' , page : 'https://soundcloud.com/forss/flickermood' , service : 'soundcloud' } ) ;

        expect( readEmbed( 'https://soundcloud.com/forss/sets/soulhack' ).height ).toBe( 450 ) ;
        expect( readEmbed( 'https://soundcloud.com/forss/flickermood/s-AbC12' ).page ).toBe( 'https://soundcloud.com/forss/flickermood/s-AbC12' ) ;
        expect( readEmbed( 'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/flickermood' ).page ).toBe( track.page ) ;

        const numbered = readEmbed( 'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/293&color=0066cc' ) ;

        expect( numbered.id ).toBe( 'https://api.soundcloud.com/tracks/293' ) ;
        expect( numbered.page ).toBeUndefined() ;

        for ( const path of [ '' , 'forss' , 'forss/tracks' , 'forss/sets' , 'discover/sets/x' , 'forss/flickermood/more' ] )
        {
            expect( readEmbed( `https://soundcloud.com/${ path }` ) ).toBeNull() ;
        }

        expect( readEmbed( 'https://on.soundcloud.com/abc' ) ).toBeNull() ;
    } ) ;

    test( 'Dailymotion : only with the number of a player' , () =>
    {
        expect( partsOf( 'https://geo.dailymotion.com/player/xfh28.html?video=x7tgad0&startTime=15' ) ).toEqual( { id : 'x7tgad0' , player : 'xfh28' , service : 'dailymotion' , start : 15 } ) ;

        const page = 'https://www.dailymotion.com/video/x7tgad0_midnight-sun' ;

        expect( readEmbed( page ) ).toBeNull() ;

        const services = [ { ...DAILYMOTION , player : 'x1abc' } ] ;

        for ( const address of [ page , 'https://dai.ly/x7tgad0' , 'https://geo.dailymotion.com/player.html?video=x7tgad0' ] )
        {
            expect( frameOf( address , { services } ) ).toBe( 'https://geo.dailymotion.com/player/x1abc.html?video=x7tgad0' ) ;
        }
    } ) ;

    test( 'what only looks like a service is not one' , () =>
    {
        for ( const address of
        [
            null ,
            undefined ,
            12 ,
            '' ,
            ID ,
            '/watch?v=aqz-KE-bpKQ' ,
            `http://www.youtube.com/watch?v=${ ID }` ,
            `https://www.youtube.com.example.com/watch?v=${ ID }` ,
            `https://notyoutube.com/watch?v=${ ID }` ,
            `https://user:pass@www.youtube.com/watch?v=${ ID }` ,
            `https://example.com/?u=https://youtu.be/${ ID }` ,
            'https://www.youtube.com/watch?v="><script>' ,
            'https://www.youtube.com/embed/..%2F..%2Fx' ,
            'https://www.youtube.com/@blender' ,
            'https://vimeo.com/1"onload=x' ,
            'javascript:alert(1)//youtu.be/aqz-KE-bpKQ' ,
        ] )
        {
            expect( readEmbed( address ) ).toBeNull() ;
        }
    } ) ;

    test( 'fewer services, or another one' , () =>
    {
        expect( readEmbed( 'https://vimeo.com/76979871' , { services : [ YOUTUBE ] } ) ).toBeNull() ;

        const mine =
        {
            address : ( { id } ) => `https://player.example.com/${ id }` ,
            label   : 'Example' ,
            name    : 'example' ,
            origin  : 'https://player.example.com' ,
            read    : url => ( url.hostname === 'example.com' ? { id : url.pathname.slice( 1 ) } : null ) ,
        } ;

        const services = [ ...EMBED_SERVICES , mine ] ;

        expect( readEmbed( 'https://example.com/42' , { services } ) ).toEqual( { id : '42' , kind : 'video' , service : 'example' } ) ;
        expect( frameOf( 'https://example.com/42' , { services } ) ).toBe( 'https://player.example.com/42' ) ;

        // A frame elsewhere than where the service says it is.
        const lying = { ...mine , origin : 'https://other.example.com' } ;

        expect( frameOf( 'https://example.com/42' , { services : [ lying ] } ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'embedAddress' , () =>
{
    test( 'the most discreet player of each service' , () =>
    {
        expect( frameOf( `https://youtu.be/${ ID }?t=90` , { autoPlay : true , locale : 'fr' } ) ).toBe( `https://www.youtube-nocookie.com/embed/${ ID }?playsinline=1&rel=0&autoplay=1&hl=fr&start=90` ) ;
        expect( frameOf( `https://www.youtube.com/playlist?list=${ LIST }` ) ).toBe( `https://www.youtube-nocookie.com/embed/videoseries?playsinline=1&rel=0&list=${ LIST }` ) ;
        expect( frameOf( 'https://vimeo.com/76979871/8272103f6e#t=90' , { autoPlay : true } ) ).toBe( 'https://player.vimeo.com/video/76979871?h=8272103f6e&dnt=1&autoplay=1#t=90s' ) ;
        expect( frameOf( 'https://soundcloud.com/forss/flickermood' , { autoPlay : true } ) ).toBe( 'https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fforss%2Fflickermood&auto_play=true&hide_related=true' ) ;
    } ) ;

    test( 'nothing for nothing, and the origins a policy has to allow' , () =>
    {
        expect( embedAddress( null ) ).toBeNull() ;
        expect( EMBED_ORIGINS.youtube ).toBe( 'https://www.youtube-nocookie.com' ) ;
        expect( Object.keys( EMBED_ORIGINS ) ).toEqual( [ 'youtube' , 'vimeo' , 'soundcloud' , 'dailymotion' ] ) ;
    } ) ;
} ) ;
