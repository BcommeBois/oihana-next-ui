import { afterEach , describe , expect , test } from 'bun:test' ;

import createSeeker    from '../../../src/helpers/media/info/createSeeker' ;
import frameTimes      from '../../../src/helpers/media/info/frameTimes' ;
import openVideo       from '../../../src/helpers/media/info/openVideo' ;
import sourceName      from '../../../src/helpers/media/info/sourceName' ;
import readVideoFrames from '../../../src/helpers/media/readVideoFrames' ;

import { framePage } from '../../support/frames' ;

const { document : page } = globalThis ;

const film = new File( [ 'x' ] , 'harbour.mp4' , { type : 'video/mp4' } ) ;

const opening = options =>
{
    globalThis.document = framePage( options ) ;
    return globalThis.document.videos ;
} ;

afterEach( () =>
{
    globalThis.document = page ;
} ) ;

describe( 'frameTimes' , () =>
{
    test( 'spread over the video, neither its start nor its end' , () =>
    {
        expect( frameTimes( 60 , 4 ) ).toEqual( [ 7.5 , 22.5 , 37.5 , 52.5 ] ) ;
        expect( frameTimes( 33 , 8 ) ).toHaveLength( 8 ) ;
    } ) ;

    test( 'fewer in a very short video, one at least, and none without a length' , () =>
    {
        expect( frameTimes( 1 , 8 ) ).toEqual( [ 0.125 , 0.375 , 0.625 , 0.875 ] ) ;
        expect( frameTimes( 0.1 , 8 ) ).toEqual( [ 0.05 ] ) ;
        expect( frameTimes( 60 , 0 ) ).toEqual( [] ) ;
        expect( frameTimes( undefined , 8 ) ).toEqual( [] ) ;
    } ) ;
} ) ;

test( 'the name of a file, or the end of an address' , () =>
{
    expect( sourceName( film ) ).toBe( 'harbour.mp4' ) ;
    expect( sourceName( '/medias/harbour.mp4?v=2#t=3' ) ).toBe( 'harbour.mp4' ) ;
    expect( sourceName( new Blob( [] ) ) ).toBe( 'media' ) ;
} ) ;

describe( 'createSeeker' , () =>
{
    test( 'one move at a time : only the last instant asked is kept on the way' , async () =>
    {
        opening( { wait : 2 } ) ;

        const video = globalThis.document.createElement( 'video' ) ;

        const goTo = createSeeker( video ) ;

        goTo( 1 ) ;
        goTo( 2 ) ;
        goTo( 3 ) ;
        await goTo( 4 ) ;

        expect( video.moves ).toEqual( [ 1 , 4 ] ) ;

        await goTo( 4 ) ;
        await goTo( 9 ) ;

        expect( video.moves ).toEqual( [ 1 , 4 , 9 ] ) ;
        expect( video.currentTime ).toBe( 9 ) ;
    } ) ;

    test( 'a video that does not move is refused' , async () =>
    {
        opening( { fixed : true } ) ;

        await expect( createSeeker( globalThis.document.createElement( 'video' ) )( 20 ) ).rejects.toThrow( 'cannot be moved' ) ;
    } ) ;
} ) ;

describe( 'openVideo' , () =>
{
    test( 'gives the length, asks for the images of an address, and lets go of the video' , async () =>
    {
        const videos = opening() ;

        const { close , duration , video } = await openVideo( '/harbour.mp4' ) ;

        expect( duration ).toBe( 60 ) ;
        expect( video ).toBe( videos[ 0 ] ) ;
        expect( video ).toMatchObject( { crossOrigin : 'anonymous' , muted : true , src : '/harbour.mp4' } ) ;

        close() ;
        expect( video.src ).toBeUndefined() ;
    } ) ;

    test( 'refused : a format not known, no image, no length ; the video is let go of each time' , async () =>
    {
        for ( const options of [ { fails : true } , { videoWidth : 0 } , { duration : Number.NaN } ] )
        {
            const videos = opening( options ) ;

            await expect( openVideo( film ) ).rejects.toThrow() ;
            expect( videos[ 0 ].src ).toBeUndefined() ;
        }
    } ) ;
} ) ;

describe( 'readVideoFrames' , () =>
{
    test( 'opens the video once, and gives the images one by one' , async () =>
    {
        const videos = opening( { dark : time => time < 10 } ) ;
        const seen   = [] ;

        const frames = await readVideoFrames( film , { count : 4 , onFrame : frame => seen.push( frame ) } ) ;

        expect( videos ).toHaveLength( 1 ) ;
        expect( videos[ 0 ].src ).toBeUndefined() ;
        expect( seen ).toEqual( frames ) ;

        expect( frames.map( ( { dark , height , time , width } ) => ( { dark , height , time , width } ) ) ).toEqual(
        [
            { dark : true  , height : 180 , time : 7.5  , width : 320 } ,
            { dark : false , height : 180 , time : 22.5 , width : 320 } ,
            { dark : false , height : 180 , time : 37.5 , width : 320 } ,
            { dark : false , height : 180 , time : 52.5 , width : 320 } ,
        ] ) ;

        expect( frames[ 1 ].file ).toMatchObject( { name : 'harbour.jpg' , type : 'image/jpeg' } ) ;
        expect( await frames[ 1 ].file.text() ).toBe( 'image at 22.5' ) ;
    } ) ;

    test( 'at the instants asked, inside the video ; upright, whole' , async () =>
    {
        opening( { videoHeight : 1920 , videoWidth : 1080 } ) ;

        const frames = await readVideoFrames( '/a.webm' , { size : 1280 , times : [ -2 , 5 , 90 ] } ) ;

        expect( frames.map( ( { time } ) => time ) ).toEqual( [ 0 , 5 , 60 ] ) ;
        expect( frames[ 0 ] ).toMatchObject( { height : 1280 , width : 720 } ) ;
    } ) ;

    test( 'the signal stops it, and the video is let go' , async () =>
    {
        const videos     = opening() ;
        const controller = new AbortController() ;
        const seen       = [] ;

        const reading = readVideoFrames( film ,
        {
            onFrame : frame => { seen.push( frame ) ; controller.abort() ; } ,
            signal  : controller.signal ,
        } ) ;

        await expect( reading ).rejects.toMatchObject( { name : 'AbortError' } ) ;

        expect( seen ).toHaveLength( 1 ) ;
        expect( videos[ 0 ].src ).toBeUndefined() ;
    } ) ;

    test( 'rejected for a video that cannot be read, or that does not move' , async () =>
    {
        opening( { fails : true } ) ;
        await expect( readVideoFrames( film ) ).rejects.toThrow( 'unknown format' ) ;

        opening( { fixed : true } ) ;
        await expect( readVideoFrames( film ) ).rejects.toThrow( 'cannot be moved' ) ;
    } ) ;
} ) ;
