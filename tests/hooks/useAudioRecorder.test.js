import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import useAudioRecorder , { RECORDER_STATUS } from '../../src/hooks/useAudioRecorder' ;
import useMediaStream   , { STREAM_STATUS } from '../../src/hooks/useMediaStream' ;

import { runHook }      from '../support/hook' ;
import { FakeRecorder } from '../support/recorder' ;

const wait = ( delay = 5 ) => new Promise( resolve => setTimeout( resolve , delay ) ) ;

const names = [ 'MediaRecorder' , 'document' , 'isSecureContext' , 'navigator' ] ;

describe( 'useAudioRecorder' , () =>
{
    const before = names.map( name => Object.getOwnPropertyDescriptor( globalThis , name ) ) ;

    const put = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

    const running = [] ;

    let answer ;
    let page ;
    let recorded ;
    let track ;

    const run = make =>
    {
        const hook = runHook( make ) ;
        running.push( hook ) ;
        return hook ;
    } ;

    const recorder = options => run( () => useAudioRecorder( { onRecord : ( ...args ) => recorded.push( args ) , ...options } ) ) ;

    beforeEach( () =>
    {
        recorded = [] ;
        track    = Object.assign( new EventTarget() , { stopped : false , stop() { this.stopped = true ; } } ) ;
        page     = Object.assign( new EventTarget() , { visibilityState : 'visible' } ) ;
        answer   = async () => ( { getTracks : () => [ track ] } ) ;

        FakeRecorder.types = [ 'audio/mp4;codecs=mp4a.40.2' ] ;

        put( 'MediaRecorder' , FakeRecorder ) ;
        put( 'document' , page ) ;
        put( 'isSecureContext' , true ) ;
        put( 'navigator' , { mediaDevices : { getUserMedia : () => answer() } } ) ;
    } ) ;

    afterEach( () =>
    {
        for ( const hook of running.splice( 0 ) )
        {
            hook.unmount() ;
        }

        names.forEach( ( name , index ) =>
        {
            if ( before[ index ] )
            {
                Object.defineProperty( globalThis , name , before[ index ] ) ;
            }
            else
            {
                delete globalThis[ name ] ;
            }
        } ) ;
    } ) ;

    test( 'records, pauses, stops, and closes the microphone' , async () =>
    {
        const hook = recorder() ;

        expect( hook.current.status ).toBe( RECORDER_STATUS.IDLE ) ;

        hook.current.start() ;
        expect( hook.current.status ).toBe( RECORDER_STATUS.STARTING ) ;

        await wait() ;
        expect( hook.current.status ).toBe( RECORDER_STATUS.RECORDING ) ;

        hook.current.pause() ;
        expect( [ hook.current.status , FakeRecorder.last.state , track.stopped ] ).toEqual( [ RECORDER_STATUS.PAUSED , 'paused' , false ] ) ;

        hook.current.resume() ;
        expect( [ hook.current.status , FakeRecorder.last.state ] ).toEqual( [ RECORDER_STATUS.RECORDING , 'recording' ] ) ;

        hook.current.stop() ;
        await wait() ;

        expect( hook.current.status ).toBe( RECORDER_STATUS.IDLE ) ;
        expect( track.stopped ).toBe( true ) ;
        expect( recorded ).toHaveLength( 1 ) ;
        expect( recorded[ 0 ][ 0 ].file.type ).toBe( 'audio/mp4' ) ;
        expect( recorded[ 0 ][ 1 ] ).toBe( 'stop' ) ;
    } ) ;

    test( 'cancelled, or left in the middle, gives nothing' , async () =>
    {
        const hook = recorder() ;

        hook.current.start() ;
        await wait() ;
        hook.current.cancel() ;
        await wait() ;

        expect( [ hook.current.status , track.stopped ] ).toEqual( [ RECORDER_STATUS.IDLE , true ] ) ;

        track.stopped = false ;
        hook.current.start() ;
        await wait() ;
        hook.unmount() ;
        await wait() ;

        expect( track.stopped ).toBe( true ) ;
        expect( recorded ).toHaveLength( 0 ) ;
    } ) ;

    test( 'ends by itself at its longest length' , async () =>
    {
        const hook = recorder( { maxDuration : 0.15 } ) ;

        hook.current.start() ;
        await wait( 400 ) ;

        expect( hook.current.status ).toBe( RECORDER_STATUS.IDLE ) ;
        expect( recorded[ 0 ][ 1 ] ).toBe( 'limit' ) ;
    } ) ;

    test( 'the microphone cut : what was said is given' , async () =>
    {
        const hook = recorder() ;

        hook.current.start() ;
        await wait() ;

        track.dispatchEvent( new Event( 'ended' ) ) ;
        await wait() ;

        expect( hook.current.status ).toBe( RECORDER_STATUS.IDLE ) ;
        expect( recorded[ 0 ][ 1 ] ).toBe( 'cut' ) ;
    } ) ;

    test( 'refused, then allowed' , async () =>
    {
        const allowed = answer ;
        answer = async () => { throw Object.assign( new Error() , { name : 'NotAllowedError' } ) ; } ;

        const hook = recorder() ;

        hook.current.start() ;
        await wait() ;
        expect( hook.current.status ).toBe( RECORDER_STATUS.DENIED ) ;

        answer = allowed ;
        hook.current.start() ;
        await wait() ;
        expect( hook.current.status ).toBe( RECORDER_STATUS.RECORDING ) ;
    } ) ;

    test( 'a browser that records nothing does not open the microphone' , () =>
    {
        delete globalThis.MediaRecorder ;

        const hook = recorder() ;

        hook.current.start() ;
        expect( hook.current.status ).toBe( RECORDER_STATUS.UNSUPPORTED ) ;

        hook.current.cancel() ;
        expect( hook.current.status ).toBe( RECORDER_STATUS.IDLE ) ;
    } ) ;

    test( 'goes on in another tab, where a camera stops' , async () =>
    {
        const voice  = run( () => useMediaStream( { audio : true , background : true } ) ) ;
        const camera = run( () => useMediaStream( { video : true } ) ) ;

        await wait() ;

        page.visibilityState = 'hidden' ;
        page.dispatchEvent( new Event( 'visibilitychange' ) ) ;

        expect( voice.current.status ).toBe( STREAM_STATUS.LIVE ) ;
        expect( camera.current.status ).toBe( STREAM_STATUS.IDLE ) ;
    } ) ;
} ) ;
