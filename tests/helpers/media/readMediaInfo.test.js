import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import isDark        from '../../../src/helpers/images/isDark' ;
import posterTimes   from '../../../src/helpers/media/info/posterTimes' ;
import readMediaInfo from '../../../src/helpers/media/readMediaInfo' ;

import { FakeMedia } from '../../support/media' ;

const { document : page } = globalThis ;

let made ;

/**
 * A tag that opens as `opens` says : properties once its metadata is read, or an `error`.
 */
class Tag extends FakeMedia
{
    constructor( opens )
    {
        super( { currentTime : undefined } ) ;

        let time = 0 ;

        Object.defineProperty( this , 'currentTime' ,
        {
            get : () => time ,
            set : value =>
            {
                time = Math.min( value ?? 0 , opens?.end ?? value ) ;
                queueMicrotask( () => this.dispatchEvent( new Event( 'seeked' ) ) ) ;
            } ,
        } ) ;

        this.opens = opens ;
    }

    load()
    {
        if ( this.src && this.opens )
        {
            const { end : _end , ...props } = this.opens ;
            queueMicrotask( () => this.emit( props.error ? 'error' : 'loadedmetadata' , props ) ) ;
        }
    }

    removeAttribute()
    {
        this.src = undefined ;
    }
}

const opening = opens =>
{
    globalThis.document = { createElement : () => { made = new Tag( opens ) ; return made ; } } ;
} ;

const video = new File( [ 'x' ] , 'a.mp4' , { type : 'video/mp4' } ) ;
const sound = new File( [ 'x' ] , 'a.mp3' , { type : 'audio/mpeg' } ) ;

const WITHOUT_POSTER = { read : [ 'dimensions' , 'duration' , 'peaks' ] } ;

beforeEach( () => { made = null ; } ) ;
afterEach( () => { globalThis.document = page ; } ) ;

describe( 'readMediaInfo' , () =>
{
    test( 'a video : its length and its size, then the file is let go' , async () =>
    {
        opening( { duration : 12.5 , videoHeight : 720 , videoWidth : 1280 } ) ;

        expect( await readMediaInfo( video , WITHOUT_POSTER ) ).toEqual( { duration : 12.5 , height : 720 , playable : true , width : 1280 } ) ;
        expect( made.src ).toBeUndefined() ;

        expect( await readMediaInfo( video , { read : [ 'duration' ] } ) ).toEqual( { duration : 12.5 , playable : true } ) ;
    } ) ;

    test( 'a recording that does not say its length' , async () =>
    {
        opening( { duration : Number.POSITIVE_INFINITY , end : 42.3 } ) ;

        expect( await readMediaInfo( sound , { read : [ 'duration' ] } ) ).toEqual( { duration : 42.3 , playable : true } ) ;
        expect( made.currentTime ).toBe( 0 ) ;
    } ) ;

    test( 'not playable here : a format unknown, or a video without its images' , async () =>
    {
        opening( { error : { code : 4 } } ) ;
        expect( await readMediaInfo( video ) ).toEqual( { playable : false } ) ;

        // An address may only have failed to answer.
        expect( await readMediaInfo( '/a.mp4' ) ).toEqual( {} ) ;
        expect( made.crossOrigin ).toBe( 'anonymous' ) ;

        opening( { duration : 3 , videoHeight : 0 , videoWidth : 0 } ) ;
        expect( await readMediaInfo( video ) ).toEqual( { duration : 3 , playable : false } ) ;
    } ) ;

    test( 'a WebM without an image is a sound' , async () =>
    {
        opening( { duration : 7 , videoHeight : 0 , videoWidth : 0 } ) ;

        const sounds = [ new File( [ 'x' ] , 'voice.webm' , { type : 'video/webm' } ) , new File( [ 'x' ] , 'voice.webm' ) ] ;

        for ( const voice of sounds )
        {
            expect( await readMediaInfo( voice , { read : [ 'duration' ] } ) ).toEqual( { duration : 7 , kind : 'audio' , playable : true } ) ;
        }
    } ) ;

    test( 'a file that does not answer is given up, a poster that fails is left out' , async () =>
    {
        opening( null ) ;
        expect( await readMediaInfo( video , { timeout : 1 } ) ).toEqual( {} ) ;

        // This page has no canvas.
        opening( { duration : 3 , videoHeight : 9 , videoWidth : 16 } ) ;
        expect( await readMediaInfo( video ) ).toEqual( { duration : 3 , height : 9 , playable : true , width : 16 } ) ;
    } ) ;

    test( 'only the signal rejects' , async () =>
    {
        opening( null ) ;

        const controller = new AbortController() ;
        const reading    = readMediaInfo( video , { signal : controller.signal } ) ;

        controller.abort() ;

        await expect( reading ).rejects.toMatchObject( { name : 'AbortError' } ) ;
        await expect( readMediaInfo( video , { signal : controller.signal } ) ).rejects.toMatchObject( { name : 'AbortError' } ) ;
    } ) ;

    test( 'a PDF is read by the function given' , async () =>
    {
        const pdf  = new File( [ 'x' ] , 'plan.pdf' , { type : 'application/pdf' } ) ;
        const asks = [] ;

        const read = async ( _source , options ) => { asks.push( options ) ; return { pages : 4 , poster : options.poster ? 'image' : undefined } ; } ;

        expect( await readMediaInfo( pdf ) ).toEqual( {} ) ;
        expect( await readMediaInfo( pdf , { pdf : read } ) ).toEqual( { pages : 4 , poster : 'image' } ) ;
        expect( await readMediaInfo( pdf , { pdf : read , read : [ 'pages' ] } ) ).toEqual( { pages : 4 } ) ;
        expect( await readMediaInfo( pdf , { pdf : read , read : [ 'duration' ] } ) ).toEqual( {} ) ;
        expect( await readMediaInfo( pdf , { pdf : () => Promise.reject( new Error( 'locked' ) ) } ) ).toEqual( {} ) ;

        expect( asks ).toHaveLength( 2 ) ;
        expect( asks[ 0 ].name ).toBe( 'plan.pdf' ) ;
    } ) ;

    test( 'nothing to read in another file' , async () =>
    {
        expect( await readMediaInfo( new File( [ 'x' ] , 'a.zip' , { type : 'application/zip' } ) ) ).toEqual( {} ) ;
    } ) ;
} ) ;

describe( 'the image of a video' , () =>
{
    test( 'where it is looked for' , () =>
    {
        expect( posterTimes( 60 ) ).toEqual( [ 1 , 6 , 15 , 30 ] ) ;
        expect( posterTimes( 1 ) ).toEqual( [ 0.5 , 0.1 , 0.25 ] ) ;
        expect( posterTimes( undefined ) ).toEqual( [ 0 ] ) ;
    } ) ;

    test( 'almost black, or not' , () =>
    {
        expect( isDark( [ 0 , 0 , 0 , 255 , 10 , 10 , 10 , 255 ] ) ).toBe( true ) ;
        expect( isDark( [ 0 , 0 , 0 , 255 , 200 , 200 , 200 , 255 ] ) ).toBe( false ) ;
        expect( isDark( [] ) ).toBe( true ) ;
    } ) ;
} ) ;
