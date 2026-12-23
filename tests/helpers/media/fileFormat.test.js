import { describe , expect , test } from 'bun:test' ;

import fileFormat from '../../../src/helpers/media/fileFormat' ;

describe( 'fileFormat' , () =>
{
    test.each(
    [
        [ 'image/jpeg' , undefined , 'JPEG' ] ,
        [ 'image/svg+xml' , undefined , 'SVG' ] ,
        [ 'audio/x-wav' , undefined , 'WAV' ] ,
        [ 'audio/mpeg' , undefined , 'MP3' ] ,
        [ 'video/quicktime; codecs="hvc1"' , undefined , 'MOV' ] ,
        [ 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' , undefined , 'DOCX' ] ,
        [ 'application/octet-stream' , 'plan.dwg' , 'DWG' ] ,
        [ 'text/plain' , 'notes.md' , 'MD' ] ,
        [ 'text/plain' , 'Notes' , 'TXT' ] ,
        [ 'text/markdown' , undefined , 'MD' ] ,
        [ 'application/something-long' , 'Report' , '' ] ,
        [ null , 'a.PDF' , 'PDF' ] ,
        [ null , null , '' ] ,
    ] )( '%p, %p : %p' , ( type , name , expected ) =>
    {
        expect( fileFormat( type , name ) ).toBe( expected ) ;
    } ) ;
} ) ;
