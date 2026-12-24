import { describe , expect , test } from 'bun:test' ;

import fromSchema from '../../../src/helpers/media/fromSchema' ;

const COPIES =
[
    { contentUrl : '/1?size=thumb'  , height : 160 , name : 'thumb'  , width : 160 } ,
    { contentUrl : '/1?size=large'  , height : 960 , name : 'large'  , width : 1280 } ,
    { contentUrl : '/1?size=medium' , height : 480 , name : 'medium' , width : 640 } ,
] ;

const photo = { _key : '1' , contentUrl : '/1' , encodingFormat : 'image/webp' , name : 'North front' , thumbnail : COPIES } ;

describe( 'fromSchema' , () =>
{
    test( 'an image : its largest copy, or its original when asked' , () =>
    {
        expect( fromSchema( photo ) ).toMatchObject( { id : '1' , kind : 'image' , poster : undefined , src : '/1?size=large' , title : 'North front' , type : 'image/webp' } ) ;
        expect( fromSchema( photo , { prefer : 'original' } ).src ).toBe( '/1' ) ;
        expect( fromSchema( { ...photo , thumbnail : undefined } ).src ).toBe( '/1' ) ;
        expect( fromSchema( { ...photo , contentUrl : undefined } , { prefer : 'original' } ).src ).toBe( '/1?size=large' ) ;
    } ) ;

    test( 'a video : its file, its poster, its captions, its length' , () =>
    {
        const film =
        {
            caption        : [ { contentUrl : '/2.fr.vtt' , inLanguage : 'fr' , name : 'Français' } , { contentUrl : '/2.en.vtt' , inLanguage : { alternateName : 'en' } } ] ,
            contentUrl     : '/2' ,
            duration       : 'PT1M30S' ,
            encodingFormat : 'video/mp4' ,
            thumbnail      : COPIES ,
        } ;

        expect( fromSchema( film ) ).toMatchObject(
        {
            caption  : undefined ,
            duration : 90 ,
            kind     : 'video' ,
            poster   : '/1?size=large' ,
            src      : '/2' ,
            tracks   : [ { label : 'Français' , src : '/2.fr.vtt' , srcLang : 'fr' } , { label : 'en' , src : '/2.en.vtt' , srcLang : 'en' } ] ,
        } ) ;
    } ) ;

    test.each( [ [ 33 , 33 ] , [ '33' , 33 ] , [ 0 , 0 ] , [ { value : 2 , unitCode : 'MIN' } , 120 ] , [ 'soon' , undefined ] , [ null , undefined ] ] )( 'the duration %p is %p seconds' , ( duration , expected ) =>
    {
        expect( fromSchema( { duration } ).duration ).toBe( expected ) ;
    } ) ;

    test.each( [ [ 4 , 4 ] , [ '4' , 4 ] , [ 'many' , undefined ] , [ null , undefined ] , [ undefined , undefined ] ] )( 'numberOfPages %p gives %p pages' , ( numberOfPages , expected ) =>
    {
        expect( fromSchema( { encodingFormat : 'application/pdf' , numberOfPages } ).pages ).toBe( expected ) ;
    } ) ;

    test( 'it reads properties, never the type of the object' , () =>
    {
        expect( fromSchema( { '@type' : 'VideoObject' , contentUrl : '/3' , encodingFormat : 'application/pdf' } ).kind ).toBe( 'pdf' ) ;
        expect( fromSchema( { '@type' : 'Anything' , contentUrl : '/3.mp3' } ).kind ).toBe( 'audio' ) ;
    } ) ;

    test( 'the addresses go through the host, with their media' , () =>
    {
        const addressOf = ( url , { _key } ) => `/relay/${ _key }?of=${ url }` ;

        const item = fromSchema( { _key : '4' , caption : { contentUrl : '/4.vtt' } , contentUrl : '/4' , encodingFormat : 'video/mp4' , thumbnail : '/4.jpg' } , { addressOf } ) ;

        expect( item.src ).toBe( '/relay/4?of=/4' ) ;
        expect( item.poster ).toBe( '/relay/4?of=/4.jpg' ) ;
        expect( item.tracks[ 0 ].src ).toBe( '/relay/4?of=/4.vtt' ) ;
    } ) ;

    test( 'no viewer : without an address, or played by another site' , () =>
    {
        for ( const media of [ { ...photo , contentUrl : null , thumbnail : null } , { ...photo , nature : 'embedded' } ] )
        {
            expect( fromSchema( media ) ).toMatchObject( { kind : 'file' , src : undefined , type : 'image/webp' } ) ;
        }
    } ) ;

    test( 'said not viewable : no viewer, and the file still to download' , () =>
    {
        expect( fromSchema( { ...photo , viewable : false } ) ).toMatchObject( { kind : 'file' , src : '/1' } ) ;
        expect( fromSchema( { contentUrl : '/6' , encodingFormat : 'application/zip' } ) ).toMatchObject( { kind : 'file' , src : '/6' } ) ;
    } ) ;

    test( 'the origin of the file is not the document of a PDF, and the media stays whole' , () =>
    {
        const media = { contentUrl : '/5' , encodingFormat : 'application/pdf' , source : { name : 'archive' } } ;
        const item  = fromSchema( media ) ;

        expect( item.source ).toBeUndefined() ;
        expect( item.record ).toBe( media ) ;
    } ) ;

    test( 'people, keywords, camera and place, in the shapes they come in' , () =>
    {
        const item = fromSchema(
        {
            author          : [ { familyName : 'Lovelace' , givenName : 'Ada' } , 'Grace' ] ,
            contentLocation : { geo : { latitude : 48.85 , longitude : '2.35' } } ,
            copyrightHolder : { name : 'The Archive' } ,
            exifData        : [ { name : 'make' , value : 'Canon' } , { name : 'model' , value : 'Canon EOS R5' } ] ,
            keywords        : 'front, stone , ' ,
        } ) ;

        expect( item ).toMatchObject( { author : 'Ada Lovelace, Grace' , camera : 'Canon EOS R5' , contentLocation : { latitude : 48.85 , longitude : 2.35 } , copyright : 'The Archive' , keywords : [ 'front' , 'stone' ] } ) ;

        // What the photo says of its author comes before the account that sent it.
        expect( fromSchema( { author : { name : 'ada' } , exifData : [ { name : 'author' , value : 'Grace' } , { name : 'make' , value : 'Leica' } , { name : 'model' , value : 'Q3' } ] } ) ).toMatchObject( { author : 'Grace' , camera : 'Leica Q3' } ) ;
    } ) ;

    test( 'nothing, or nonsense : no throw' , () =>
    {
        expect( fromSchema( null ) ).toBeNull() ;
        expect( fromSchema( 'photo' ) ).toBeNull() ;
        expect( fromSchema( { contentSize : 'big' , exifData : 'f/2' , height : -1 , identifier : { value : 'x' } , keywords : 12 , name : 4 , thumbnail : [ null , {} ] } ) )
            .toMatchObject( { height : undefined , id : undefined , keywords : undefined , kind : 'file' , size : undefined , title : undefined } ) ;
    } ) ;

    test( 'a media of another site : its address, its image, and no file' , () =>
    {
        const film = { _key : '9' , embedUrl : 'https://www.youtube.com/embed/aqz-KE-bpKQ' , name : 'The film' , nature : 'embedded' , thumbnail : '/9.jpg' } ;

        expect( fromSchema( film ) ).toMatchObject( { kind : 'embed' , poster : '/9.jpg' , src : undefined , title : 'The film' , url : film.embedUrl } ) ;

        // Not one of the services, or not to be seen : its name, and its page in the first case.
        expect( fromSchema( { ...film , embedUrl : 'https://example.com/9' } ) ).toMatchObject( { kind : 'file' , url : 'https://example.com/9' } ) ;
        expect( fromSchema( { ...film , viewable : false } ) ).toMatchObject( { kind : 'file' , url : undefined } ) ;
        expect( fromSchema( film , { services : [] } ).kind ).toBe( 'file' ) ;

        // A file of its own is never taken for one.
        expect( fromSchema( { contentUrl : '/a.mp4' , embedUrl : film.embedUrl , encodingFormat : 'video/mp4' } ) ).toMatchObject( { kind : 'video' , url : undefined } ) ;
    } ) ;

    test( 'the captions of a video, in `subtitles` first' , () =>
    {
        const file = { contentUrl : '/s.vtt' , inLanguage : 'fr' , name : 'Français' } ;

        const video = { caption : 'A walk' , contentUrl : '/a.mp4' , encodingFormat : 'video/mp4' , subtitles : [ file ] } ;

        expect( fromSchema( video ) ).toMatchObject( { caption : 'A walk' , tracks : [ { label : 'Français' , src : '/s.vtt' , srcLang : 'fr' } ] } ) ;
        expect( fromSchema( { ...video , subtitles : [] } ).tracks ).toBeUndefined() ;
    } ) ;

    test( 'every copy of an image, the largest first' , () =>
    {
        const image = { contentUrl : '/o.jpg' , encodingFormat : 'image/jpeg' , thumbnail : [ { contentUrl : '/s.jpg' , height : 100 , width : 100 } , { contentUrl : '/l.jpg' , height : 900 , width : 900 } ] } ;

        expect( fromSchema( image , { addressOf : url => `/relay${ url }` } ).copies ).toEqual( [ { height : 900 , src : '/relay/l.jpg' , width : 900 } , { height : 100 , src : '/relay/s.jpg' , width : 100 } ] ) ;
        expect( fromSchema( { ...image , viewable : false } ).copies ).toBeUndefined() ;
        expect( fromSchema( { contentUrl : '/o.jpg' } ).copies ).toBeUndefined() ;
    } ) ;
} ) ;
