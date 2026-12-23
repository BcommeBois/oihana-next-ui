import { describe , expect , test } from 'bun:test' ;

import textFormat from '../../../src/helpers/files/textFormat' ;

describe( 'textFormat' , () =>
{
    test.each(
    [
        [ { type : 'text/markdown' } , 'markdown' ] ,
        [ { type : 'Text/CSV; charset=utf-8' } , 'csv' ] ,
        [ { type : 'application/json' } , 'json' ] ,
        [ { type : 'application/ld+json' } , 'json' ] ,
        [ { type : 'application/xml' } , 'text' ] ,
        [ { type : 'text/html' } , 'text' ] ,
        [ { type : 'application/x-yaml' } , 'text' ] ,
        [ { type : 'application/zip' } , null ] ,
        [ { type : 'application/pdf' , fileName : 'a.md' } , null ] ,
    ] )( 'the type : %p is %p' , ( file , expected ) =>
    {
        expect( textFormat( file ) ).toBe( expected ) ;
    } ) ;

    test.each(
    [
        [ { type : 'text/plain' } , 'text' ] ,
        [ { type : 'text/plain' , fileName : 'NOTES.MD' } , 'markdown' ] ,
        [ { type : 'text/plain' , fileName : 'Notes' , src : '/files/a.csv?v=2' } , 'csv' ] ,
        [ { type : 'application/octet-stream' , fileName : 'a.log' } , 'text' ] ,
        [ { src : '/a.tsv#top' } , 'csv' ] ,
        [ { src : '/a.docx' } , null ] ,
        [ { fileName : 'a.constructor' } , null ] ,
        [ {} , null ] ,
        [ null , null ] ,
    ] )( 'a type that says little, the name : %p is %p' , ( file , expected ) =>
    {
        expect( textFormat( file ) ).toBe( expected ) ;
    } ) ;
} ) ;
