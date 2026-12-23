import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import useMediaDevices from '../../src/hooks/useMediaDevices' ;
import useMediaStream  , { STREAM_STATUS } from '../../src/hooks/useMediaStream' ;

import { runHook } from '../support/hook' ;

const settle = () => new Promise( resolve => setTimeout( resolve , 5 ) ) ;

const refusal = name => Object.assign( new Error( name ) , { name } ) ;

/** A stream of one track, that says when it is stopped. */
const makeStream = () =>
{
    const track = Object.assign( new EventTarget() , { stopped : false , stop() { this.stopped = true ; } } ) ;
    return { getTracks : () => [ track ] , track } ;
} ;

const names = [ 'document' , 'isSecureContext' , 'navigator' ] ;

describe( 'useMediaStream' , () =>
{
    const before = names.map( name => Object.getOwnPropertyDescriptor( globalThis , name ) ) ;

    const put = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

    const running = [] ;

    let asked ;
    let page ;

    const run = options =>
    {
        const hook = runHook( () => useMediaStream( options ) ) ;
        running.push( hook ) ;
        return hook ;
    } ;

    const showPage = state =>
    {
        page.visibilityState = state ;
        page.dispatchEvent( new Event( 'visibilitychange' ) ) ;
    } ;

    beforeEach( () =>
    {
        asked = [] ;
        page  = Object.assign( new EventTarget() , { visibilityState : 'visible' } ) ;

        put( 'document' , page ) ;
        put( 'isSecureContext' , true ) ;
        put( 'navigator' , { mediaDevices : { getUserMedia : constraints => new Promise( ( give , refuse ) => asked.push( { constraints , give , refuse } ) ) } } ) ;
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

    test( 'opens what is asked, once, and closes it when the component goes' , async () =>
    {
        const hook = run( { video : { width : 640 } } ) ;

        expect( hook.current.status ).toBe( STREAM_STATUS.STARTING ) ;
        expect( asked[ 0 ].constraints ).toEqual( { audio : false , video : { width : 640 } } ) ;

        const stream = makeStream() ;
        asked[ 0 ].give( stream ) ;
        await settle() ;

        expect( hook.current ).toMatchObject( { error : null , status : STREAM_STATUS.LIVE , stream } ) ;
        expect( asked ).toHaveLength( 1 ) ;

        hook.unmount() ;
        expect( stream.track.stopped ).toBe( true ) ;
    } ) ;

    test( 'a stream that comes too late is closed' , async () =>
    {
        const hook   = run( { video : true } ) ;
        const stream = makeStream() ;

        hook.unmount() ;
        asked[ 0 ].give( stream ) ;
        await settle() ;

        expect( stream.track.stopped ).toBe( true ) ;
    } ) ;

    test( 'stops with the page hidden, and opens again with it' , async () =>
    {
        const hook   = run( { video : true } ) ;
        const stream = makeStream() ;

        asked[ 0 ].give( stream ) ;
        await settle() ;

        showPage( 'hidden' ) ;
        expect( stream.track.stopped ).toBe( true ) ;
        expect( hook.current ).toMatchObject( { status : STREAM_STATUS.IDLE , stream : null } ) ;

        showPage( 'visible' ) ;
        expect( hook.current.status ).toBe( STREAM_STATUS.STARTING ) ;
        expect( asked ).toHaveLength( 2 ) ;
    } ) ;

    test( 'says why it could not, and tries again' , async () =>
    {
        const hook = run( { video : true } ) ;

        const reasons =
        {
            NotAllowedError      : STREAM_STATUS.DENIED ,
            NotFoundError        : STREAM_STATUS.NO_DEVICE ,
            NotReadableError     : STREAM_STATUS.BUSY ,
            OverconstrainedError : STREAM_STATUS.NO_DEVICE ,
            Whatever             : STREAM_STATUS.ERROR ,
        } ;

        for ( const [ name , status ] of Object.entries( reasons ) )
        {
            asked.at( -1 ).refuse( refusal( name ) ) ;
            await settle() ;

            expect( hook.current.status ).toBe( status ) ;
            expect( hook.current.error.name ).toBe( name ) ;

            hook.current.retry() ;
            expect( hook.current.status ).toBe( STREAM_STATUS.STARTING ) ;
        }
    } ) ;

    test( 'unplugged' , async () =>
    {
        const hook   = run( { video : true } ) ;
        const stream = makeStream() ;

        asked[ 0 ].give( stream ) ;
        await settle() ;
        stream.track.dispatchEvent( new Event( 'ended' ) ) ;

        expect( hook.current ).toMatchObject( { status : STREAM_STATUS.NO_DEVICE , stream : null } ) ;
    } ) ;

    test( 'asks nothing when it is not active, without HTTPS, or without a camera' , () =>
    {
        expect( run( { active : false , video : true } ).current.status ).toBe( STREAM_STATUS.IDLE ) ;

        put( 'isSecureContext' , false ) ;
        expect( run( { video : true } ).current.status ).toBe( STREAM_STATUS.INSECURE ) ;

        put( 'isSecureContext' , true ) ;
        put( 'navigator' , {} ) ;
        expect( run( { video : true } ).current.status ).toBe( STREAM_STATUS.NO_DEVICE ) ;

        expect( asked ).toHaveLength( 0 ) ;
    } ) ;

    test( 'the cameras, once one is open, and those plugged after' , async () =>
    {
        const devices = [ { deviceId : 'a' , kind : 'videoinput' , label : 'Front' } , { deviceId : 'b' , kind : 'audioinput' , label : 'Voice' } , { deviceId : '' , kind : 'videoinput' , label : '' } ] ;
        const media   = Object.assign( new EventTarget() , { enumerateDevices : async () => devices } ) ;

        put( 'navigator' , { mediaDevices : media } ) ;

        expect( runHook( () => useMediaDevices( 'videoinput' , null ) ).current ).toEqual( [] ) ;

        const stream = makeStream() ;
        const hook   = runHook( () => useMediaDevices( 'videoinput' , stream ) ) ;
        running.push( hook ) ;
        await settle() ;

        expect( hook.current ).toEqual( [ { id : 'a' , label : 'Front' } ] ) ;

        devices.push( { deviceId : 'c' , kind : 'videoinput' , label : 'Desk' } ) ;
        media.dispatchEvent( new Event( 'devicechange' ) ) ;
        await settle() ;

        expect( hook.current.map( ( { id } ) => id ) ).toEqual( [ 'a' , 'c' ] ) ;
    } ) ;
} ) ;
