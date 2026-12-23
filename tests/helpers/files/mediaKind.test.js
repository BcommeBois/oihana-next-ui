import { describe , expect , test } from 'bun:test' ;

import mediaKind from '../../../src/helpers/files/mediaKind' ;

describe( 'mediaKind' , () =>
{
    test.each(
    [
        [ { type : 'image/webp' } , 'image' ] ,
        [ { type : 'video/quicktime' } , 'video' ] ,
        [ { type : 'audio/mpeg' } , 'audio' ] ,
        [ { type : 'Video/MP4; codecs="avc1"' } , 'video' ] ,
        [ { type : 'application/pdf' } , 'pdf' ] ,
        [ { type : 'application/zip' } , 'file' ] ,
        [ { type : 'text/plain' } , 'text' ] ,
        [ { type : 'text/csv; charset=utf-8' } , 'text' ] ,
        [ { type : 'application/ld+json' } , 'text' ] ,
        [ { type : 'text/html' } , 'text' ] ,
        [ { type : 'image/svg+xml' } , 'image' ] ,
    ] )( 'the type : %p is %p' , ( item , expected ) =>
    {
        expect( mediaKind( item ) ).toBe( expected ) ;
    } ) ;

    test.each(
    [
        [ { src : '/a.JPG' } , 'image' ] ,
        [ { src : '/plans/a.pdf?v=2#page=3' } , 'pdf' ] ,
        [ { src : 'https://example.com/a.mp4?name=b.pdf' } , 'video' ] ,
        [ { fileName : 'note.m4a' , src : '/files/12' } , 'audio' ] ,
        [ { fileName : 'film.mov' , type : 'application/octet-stream' } , 'video' ] ,
        [ { src : '/files/12' } , 'file' ] ,
        [ { src : '/a.docx' } , 'file' ] ,
        [ { src : '/a.md' } , 'text' ] ,
        [ {} , 'file' ] ,
        [ null , 'file' ] ,
    ] )( 'without a type that says something, the extension : %p is %p' , ( item , expected ) =>
    {
        expect( mediaKind( item ) ).toBe( expected ) ;
    } ) ;

    test( 'a type that is known decides, whatever the name says' , () =>
    {
        expect( mediaKind( { fileName : 'a.mp4' , type : 'application/zip' } ) ).toBe( 'file' ) ;
    } ) ;

    test( 'several formats : the first one' , () =>
    {
        expect( mediaKind( { src : [ { src : '/a' , type : 'audio/ogg' } , { src : '/a.mp3' } ] } ) ).toBe( 'audio' ) ;
        expect( mediaKind( { src : [ { src : '/a.webm' } ] } ) ).toBe( 'video' ) ;
    } ) ;

    test( 'a page of another site, when there is no file' , () =>
    {
        const url = 'https://youtu.be/aqz-KE-bpKQ' ;

        expect( mediaKind( { url } ) ).toBe( 'embed' ) ;
        expect( mediaKind( { src : '/a.jpg' , url } ) ).toBe( 'image' ) ;
        expect( mediaKind( { url : 'https://example.com/film.mp4' } ) ).toBe( 'file' ) ;
        expect( mediaKind( { kind : 'embed' , url : 'https://example.com/film' } ) ).toBe( 'embed' ) ;
    } ) ;

    test( 'the host has the last word' , () =>
    {
        expect( mediaKind( { kind : 'pdf' , type : 'application/x-plan' } ) ).toBe( 'pdf' ) ;
    } ) ;
} ) ;
