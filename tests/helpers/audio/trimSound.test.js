import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { ALL_FORMATS , BlobSource , EncodedPacketSink , Input } from 'mediabunny' ;

import trimSound from '../../../src/helpers/audio/trimSound' ;

import { NO_RANGE , SoundTrimError , WRONG_FORMAT } from '../../../src/helpers/audio/trim/SoundTrimError' ;

const TYPES = { aac : 'audio/aac' , flac : 'audio/flac' , m4a : 'audio/mp4' , mp3 : 'audio/mpeg' , ogg : 'audio/ogg' , wav : 'audio/wav' , webm : 'audio/webm' } ;

const RANGE = { end : 2.2 , start : 0.8 } ;

/** Three seconds of a sound, in this format. */
const sound = extension => new File( [ readFileSync( new URL( `../../support/sounds/short.${ extension }` , import.meta.url ) ) ] , `short.${ extension }` ) ;

/** The pieces a sound is made of, each with its time. */
const piecesOf = async file =>
{
    const input  = new Input( { formats : ALL_FORMATS , source : new BlobSource( file ) } ) ;
    const track  = await input.getPrimaryAudioTrack() ;
    const pieces = [] ;

    for await ( const { data , duration , timestamp } of new EncodedPacketSink( track ).packets() )
    {
        pieces.push( { data : Buffer.from( data ) , end : timestamp + duration , start : timestamp } ) ;
    }

    return pieces ;
} ;

const reasonOf = task => task.then( () => null , error => ( error instanceof SoundTrimError ? error.reason : error ) ) ;

describe( 'trimSound' , () =>
{
    for ( const [ extension , type ] of Object.entries( TYPES ).filter( ( [ name ] ) => name !== 'wav' ) )
    {
        test( `${ extension } : the extract, never longer than asked, its pieces untouched and none of what was cut` , async () =>
        {
            const file = sound( extension ) ;

            const cut = await trimSound( file , RANGE ) ;

            expect( cut.file.name ).toBe( file.name ) ;
            expect( cut.file.type ).toBe( type ) ;
            expect( cut.duration ).toBeLessThanOrEqual( RANGE.end - RANGE.start + 0.001 ) ;
            expect( cut.duration ).toBeGreaterThan( RANGE.end - RANGE.start - 0.3 ) ;

            const before = await piecesOf( file ) ;
            const after  = await piecesOf( cut.file ) ;

            expect( after.length ).toBeGreaterThan( 0 ) ;
            expect( after.length ).toBeLessThan( before.length ) ;

            const bytes = Buffer.from( await cut.file.arrayBuffer() ) ;

            const gone = before.filter( ( { end , start } ) => end <= RANGE.start || start >= RANGE.end ) ;

            expect( gone.length ).toBeGreaterThan( 0 ) ;
            expect( gone.filter( ( { data } ) => bytes.includes( data ) ) ).toEqual( [] ) ;

            const first = before.findIndex( ( { data } ) => data.equals( after[ 0 ].data ) ) ;

            expect( first ).toBeGreaterThan( 0 ) ;
            expect( after.every( ( { data } , rank ) => data.equals( before[ first + rank ].data ) ) ).toBe( true ) ;
        } ) ;
    }

    test( 'wav : cut where it is asked, its samples untouched' , async () =>
    {
        const file   = sound( 'wav' ) ;
        const before = Buffer.from( await file.arrayBuffer() ) ;

        const cut   = await trimSound( file , RANGE ) ;
        const after = Buffer.from( await cut.file.arrayBuffer() ) ;

        // 8000 samples a second, of two bytes.
        const samples = bytes => bytes.subarray( bytes.indexOf( 'data' ) + 8 ) ;

        expect( cut.duration ).toBe( 1.4 ) ;
        expect( cut.file.type ).toBe( TYPES.wav ) ;
        expect( samples( after ).equals( samples( before ).subarray( 0.8 * 16000 , 2.2 * 16000 ) ) ).toBe( true ) ;
    } ) ;

    test( 'to the end when more is asked, and a name of its own for a blob' , async () =>
    {
        const { duration , file } = await trimSound( new Blob( [ await sound( 'mp3' ).arrayBuffer() ] ) , { end : 99 , start : 2 } ) ;

        expect( duration ).toBeGreaterThan( 0.8 ) ;
        expect( duration ).toBeLessThan( 1.2 ) ;
        expect( file.name ).toBe( 'sound.mp3' ) ;
    } ) ;

    test( 'the type a file had stays, as the rules of a list know it' , async () =>
    {
        const given = new File( [ await sound( 'm4a' ).arrayBuffer() ] , 'a.m4a' , { type : 'audio/x-m4a' } ) ;

        expect( ( await trimSound( given , RANGE ) ).file.type ).toBe( 'audio/x-m4a' ) ;
    } ) ;

    test( 'refused : an extract that holds nothing, a file that is not a sound, a video' , async () =>
    {
        const file = sound( 'ogg' ) ;

        expect( await reasonOf( trimSound( file , { end : 1 , start : 2 } ) ) ).toBe( NO_RANGE ) ;
        expect( await reasonOf( trimSound( file , { end : 60 , start : 50 } ) ) ).toBe( NO_RANGE ) ;
        expect( await reasonOf( trimSound( file , { end : 1.004 , start : 1 } ) ) ).toBe( NO_RANGE ) ;
        expect( await reasonOf( trimSound( new File( [ 'a text' ] , 'a.mp3' ) , RANGE ) ) ).toBe( WRONG_FORMAT ) ;

        const video = new File( [ readFileSync( new URL( '../../../public/videos/bunny.mp4' , import.meta.url ) ) ] , 'bunny.mp4' ) ;

        expect( await reasonOf( trimSound( video , RANGE ) ) ).toBe( WRONG_FORMAT ) ;
    } ) ;
} ) ;
