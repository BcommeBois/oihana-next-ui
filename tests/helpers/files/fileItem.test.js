import { describe , expect , test } from 'bun:test' ;

import fileItem                    from '../../../src/helpers/files/fileItem' ;
import mediaKind , { MEDIA_KINDS } from '../../../src/helpers/files/mediaKind' ;

describe( 'fileItem' , () =>
{
    test( 'what the viewer needs, before and after the file was read' , () =>
    {
        const file = new File( [ 'content' ] , 'harbour.mp4' , { type : 'video/mp4' } ) ;

        expect( fileItem( file , { id : 'a' , src : 'blob:1' } ) ).toMatchObject( { fileName : 'harbour.mp4' , id : 'a' , size : 7 , source : file , src : 'blob:1' , title : 'harbour.mp4' , type : 'video/mp4' } ) ;
        expect( fileItem( file , { info : { duration : 2 , height : 3 , width : 4 } , poster : 'blob:2' , src : 'blob:1' } ) ).toMatchObject( { duration : 2 , height : 3 , poster : 'blob:2' , width : 4 } ) ;
    } ) ;

    test( 'a file this browser cannot play has its card ; one without a type goes by its name' , () =>
    {
        const video = new File( [] , 'a.mov' , { type : 'video/quicktime' } ) ;

        expect( mediaKind( fileItem( video , { src : 'blob:1' } ) ) ).toBe( MEDIA_KINDS.VIDEO ) ;
        expect( mediaKind( fileItem( video , { info : { playable : false } , src : 'blob:1' } ) ) ).toBe( MEDIA_KINDS.FILE ) ;
        expect( mediaKind( fileItem( new File( [] , 'voice.webm' , { type : 'video/webm' } ) , { info : { kind : 'audio' , playable : true } , src : 'blob:1' } ) ) ).toBe( MEDIA_KINDS.AUDIO ) ;
        expect( mediaKind( fileItem( new File( [] , 'notes.md' ) , { src : 'blob:1' } ) ) ).toBe( MEDIA_KINDS.TEXT ) ;
    } ) ;

    test( 'the pages of a PDF, when they are known' , () =>
    {
        const file = new File( [ 'x' ] , 'plan.pdf' , { type : 'application/pdf' } ) ;

        expect( fileItem( file , { info : { pages : 4 } , src : 'blob:1' } ).pages ).toBe( 4 ) ;
        expect( fileItem( file , { src : 'blob:1' } ).pages ).toBeUndefined() ;
    } ) ;
} ) ;
