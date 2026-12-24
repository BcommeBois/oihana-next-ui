import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import uploadFile from '../../../src/helpers/net/uploadFile' ;

/**
 * A stand-in for XMLHttpRequest : it records what was sent, and the test decides what comes back.
 */
class FakeXhr
{
    static last = null ;

    constructor()
    {
        this.headers   = {} ;
        this.upload    = {} ;
        this.status    = 0 ;
        this.responseText = '' ;
        this.aborted   = false ;
        FakeXhr.last   = this ;
    }

    open( method , url )
    {
        this.method = method ;
        this.url    = url ;
    }

    setRequestHeader( name , value )
    {
        this.headers[ name ] = value ;
    }

    send( body )
    {
        this.body = body ;
    }

    abort()
    {
        this.aborted = true ;
        this.onabort?.() ;
    }

    answer( status , text = '' )
    {
        this.status       = status ;
        this.responseText = text ;
        this.onload?.() ;
    }
}

const file = new File( [ 'hello world' ] , 'hello.txt' , { type : 'text/plain' } ) ;

let original ;

beforeEach( () =>
{
    original = globalThis.XMLHttpRequest ;
    globalThis.XMLHttpRequest = FakeXhr ;
} ) ;

afterEach( () =>
{
    globalThis.XMLHttpRequest = original ;
} ) ;

describe( 'uploadFile' , () =>
{
    test( 'sends the fields before the file, and leaves out null values' , async () =>
    {
        const promise = uploadFile( '/api/files' , { fields : { folder : '42' , tags : [ 'a' , 'b' ] , none : null } , file } ) ;
        const xhr     = FakeXhr.last ;

        expect( xhr.method ).toBe( 'POST' ) ;
        expect( xhr.url ).toBe( '/api/files' ) ;
        expect( [ ...xhr.body.keys() ] ).toEqual( [ 'folder' , 'tags' , 'tags' , 'file' ] ) ;
        expect( xhr.body.getAll( 'tags' ) ).toEqual( [ 'a' , 'b' ] ) ;
        expect( xhr.body.get( 'file' ).name ).toBe( 'hello.txt' ) ;

        xhr.answer( 201 , '{"id":"7"}' ) ;

        expect( await promise ).toEqual( { data : { id : '7' } , ok : true , status : 201 , text : '{"id":"7"}' } ) ;
    } ) ;

    test( 'a text, a number and a boolean are sent as texts, null and undefined are left out' , () =>
    {
        uploadFile( '/api/files' , { fields : { folder : 'a' , rank : 42 , shared : false , none : null , missing : undefined , list : [ 1 , null , undefined , 'b' ] } , file } ) ;

        const { body } = FakeXhr.last ;

        expect( [ ...body.keys() ] ).toEqual( [ 'folder' , 'rank' , 'shared' , 'list' , 'list' , 'file' ] ) ;
        expect( body.get( 'folder' ) ).toBe( 'a' ) ;
        expect( body.get( 'rank' ) ).toBe( '42' ) ;
        expect( body.get( 'shared' ) ).toBe( 'false' ) ;
        expect( body.getAll( 'list' ) ).toEqual( [ '1' , 'b' ] ) ;
    } ) ;

    test( 'a Blob in the fields is sent as a file' , async () =>
    {
        uploadFile( '/api/files' , { fields : { thumbnail : new Blob( [ 'pixels' ] , { type : 'image/webp' } ) } , file } ) ;

        const { body } = FakeXhr.last ;
        const sent     = body.get( 'thumbnail' ) ;

        expect( [ ...body.keys() ] ).toEqual( [ 'thumbnail' , 'file' ] ) ;
        expect( sent ).toBeInstanceOf( Blob ) ;
        expect( sent.type ).toBe( 'image/webp' ) ;
        expect( await sent.text() ).toBe( 'pixels' ) ;
    } ) ;

    test( 'a File in the fields keeps its name' , async () =>
    {
        uploadFile( '/api/files' , { fields : { thumbnail : new File( [ 'pixels' ] , 'cover.png' , { type : 'image/png' } ) } , file } ) ;

        const sent = FakeXhr.last.body.get( 'thumbnail' ) ;

        expect( sent.name ).toBe( 'cover.png' ) ;
        expect( sent.type ).toBe( 'image/png' ) ;
        expect( await sent.text() ).toBe( 'pixels' ) ;
    } ) ;

    test( 'a list may mix texts and files, in order' , async () =>
    {
        uploadFile( '/api/files' , { fields : { parts : [ 'first' , new Blob( [ 'second' ] ) , 3 , null ] } , file } ) ;

        const parts = FakeXhr.last.body.getAll( 'parts' ) ;

        expect( parts ).toHaveLength( 3 ) ;
        expect( parts[ 0 ] ).toBe( 'first' ) ;
        expect( await parts[ 1 ].text() ).toBe( 'second' ) ;
        expect( parts[ 2 ] ).toBe( '3' ) ;
    } ) ;

    test( 'an HTTP error is an answer, not an exception' , async () =>
    {
        const promise = uploadFile( '/api/files' , { file } ) ;

        FakeXhr.last.answer( 507 , '{"reason":"storageFull"}' ) ;

        const answer = await promise ;

        expect( answer.ok ).toBe( false ) ;
        expect( answer.status ).toBe( 507 ) ;
        expect( answer.data.reason ).toBe( 'storageFull' ) ;
    } ) ;

    test( 'a body that is not JSON gives data null' , async () =>
    {
        const promise = uploadFile( '/api/files' , { file } ) ;

        FakeXhr.last.answer( 413 , '' ) ;

        expect( ( await promise ).data ).toBe( null ) ;
    } ) ;

    test( 'reports the progress as a ratio' , () =>
    {
        const seen = [] ;

        uploadFile( '/api/files' , { file , onProgress : progress => seen.push( progress ) } ) ;

        FakeXhr.last.upload.onprogress( { lengthComputable : true , loaded : 50 , total : 200 } ) ;
        FakeXhr.last.upload.onprogress( { lengthComputable : true , loaded : 200 , total : 200 } ) ;

        expect( seen ).toEqual( [ { loaded : 50 , ratio : 0.25 , total : 200 } , { loaded : 200 , ratio : 1 , total : 200 } ] ) ;
    } ) ;

    test( 'an abort rejects with an AbortError' , async () =>
    {
        const controller = new AbortController() ;
        const promise    = uploadFile( '/api/files' , { file , signal : controller.signal } ) ;

        controller.abort() ;

        expect( FakeXhr.last.aborted ).toBe( true ) ;
        await expect( promise ).rejects.toMatchObject( { name : 'AbortError' } ) ;
    } ) ;

    test( 'an aborted signal sends nothing' , async () =>
    {
        FakeXhr.last = null ;

        const controller = new AbortController() ;
        controller.abort() ;

        await expect( uploadFile( '/api/files' , { file , signal : controller.signal } ) ).rejects.toMatchObject( { name : 'AbortError' } ) ;
        expect( FakeXhr.last ).toBe( null ) ;
    } ) ;

    test( 'a network failure rejects with a TypeError' , async () =>
    {
        const promise = uploadFile( '/api/files' , { file } ) ;

        FakeXhr.last.onerror() ;

        await expect( promise ).rejects.toBeInstanceOf( TypeError ) ;
    } ) ;
} ) ;
