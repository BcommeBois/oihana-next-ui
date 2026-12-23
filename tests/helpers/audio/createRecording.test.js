import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import createRecording , { RECORDING_ENDS } from '../../../src/helpers/audio/createRecording' ;
import recordingType   from '../../../src/helpers/audio/recordingType' ;

import { FakeRecorder } from '../../support/recorder' ;

const ALL = [ 'audio/mp4' , 'audio/webm;codecs=opus' , 'audio/ogg;codecs=opus' , 'audio/mp4;codecs=mp4a.40.2' ] ;

beforeEach( () =>
{
    FakeRecorder.types = ALL ;
    globalThis.MediaRecorder = FakeRecorder ;
} ) ;

afterEach( () =>
{
    delete globalThis.MediaRecorder ;
} ) ;

describe( 'recordingType' , () =>
{
    test( 'an MP4 first, then an Ogg, then a WebM' , () =>
    {
        const of = types =>
        {
            FakeRecorder.types = types ;
            return recordingType()?.type ;
        } ;

        expect( of( ALL ) ).toBe( 'audio/mp4' ) ;
        expect( of( ALL.slice( 0 , 3 ) ) ).toBe( 'audio/ogg' ) ;
        expect( of( ALL.slice( 0 , 2 ) ) ).toBe( 'audio/webm' ) ;
        expect( of( ALL.slice( 0 , 1 ) ) ).toBe( 'audio/mp4' ) ;
        expect( of( [] ) ).toBeUndefined() ;

        delete globalThis.MediaRecorder ;
        expect( recordingType() ).toBeNull() ;
    } ) ;
} ) ;

describe( 'createRecording' , () =>
{
    let time = 0 ;

    const make = options =>
    {
        time = 0 ;
        return createRecording( {} , { now : () => time , ...options } ) ;
    } ;

    test( 'a file, its length without the pauses, and its waveform' , async () =>
    {
        const recording = make( { bitrate : 32000 , name : 'message' } ) ;

        recording.addLevel( 0.1 ) ;
        time = 1000 ;
        recording.addLevel( 0.2 ) ;

        recording.pause() ;
        time = 9000 ;
        expect( recording.elapsed() ).toBe( 1 ) ;

        recording.resume() ;
        time = 10500 ;
        recording.stop() ;

        const { duration , file , peaks , reason } = await recording.ended ;

        expect( FakeRecorder.last.options ).toEqual( { audioBitsPerSecond : 32000 , mimeType : 'audio/mp4;codecs=mp4a.40.2' } ) ;
        expect( duration ).toBe( 2.5 ) ;
        expect( file.name ).toMatch( /^message-\d{4}-\d\d-\d\d-\d{6}\.m4a$/ ) ;
        expect( [ file.type , file.size ] ).toEqual( [ 'audio/mp4' , 5 ] ) ;
        expect( [ peaks.length , peaks[ 0 ] , peaks.at( -1 ) ] ).toEqual( [ 200 , 0.5 , 1 ] ) ;
        expect( reason ).toBe( RECORDING_ENDS.STOP ) ;
    } ) ;

    test( 'the drawing keeps its scale until something is louder' , () =>
    {
        const recording = make() ;

        recording.addLevel( 0.06 ) ;
        expect( recording.window( 5 ) ).toEqual( [ 0.5 ] ) ;

        time = 100 ;
        recording.addLevel( 0.6 ) ;
        expect( recording.window( 5 ).at( -1 ) ).toBe( 1 ) ;
        expect( recording.window( 1 ) ).toHaveLength( 1 ) ;
    } ) ;

    test( 'cut by the system, what was said is given' , async () =>
    {
        const recording = make() ;

        time = 4000 ;
        FakeRecorder.last.stop() ;

        expect( await recording.ended ).toMatchObject( { duration : 4 , peaks : undefined , reason : RECORDING_ENDS.CUT } ) ;
    } ) ;

    test( 'nothing once cancelled, nor when nothing was written' , async () =>
    {
        const cancelled = make() ;
        cancelled.cancel() ;
        expect( await cancelled.ended ).toBeNull() ;

        const empty = make() ;
        FakeRecorder.last.content = '' ;
        empty.stop() ;
        expect( await empty.ended ).toBeNull() ;
    } ) ;
} ) ;
