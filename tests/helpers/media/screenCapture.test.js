import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import canCaptureScreen  from '../../../src/helpers/media/canCaptureScreen' ;
import hideDialogs       from '../../../src/helpers/media/screen/hideDialogs' ;
import pictureOfStream   from '../../../src/helpers/media/screen/pictureOfStream' ;
import screenConstraints from '../../../src/helpers/media/screen/screenConstraints' ;
import useScreenCapture  from '../../../src/hooks/useScreenCapture' ;

import { runHook } from '../../support/hook' ;

const NAMES = [ 'CaptureController' , 'devicePixelRatio' , 'document' , 'innerHeight' , 'innerWidth' , 'isSecureContext' , 'navigator' , 'screen' ] ;

const before = NAMES.map( name => Object.getOwnPropertyDescriptor( globalThis , name ) ) ;

const put = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

const settle = ( ms = 5 ) => new Promise( resolve => setTimeout( resolve , ms ) ) ;

const refusal = name => Object.assign( new Error( name ) , { name } ) ;

/** A dialog that says what is done to it, in another one or not. */
const makeDialog = parent =>
{
    const dialog = { hidden : 0 , parentElement : parent ? { closest : () => parent } : null } ;

    dialog.closest = () => dialog ;
    dialog.animate = () =>
    {
        dialog.hidden += 1 ;
        return { cancel : () => { dialog.hidden -= 1 ; } } ;
    } ;

    return dialog ;
} ;

let asked ;
let log ;
let dialog ;

const makeStream = () =>
{
    const track = { stop : () => log.push( `stop, hidden ${ dialog.hidden > 0 }` ) } ;
    return { getTracks : () => [ track ] } ;
} ;

beforeEach( () =>
{
    asked  = [] ;
    log    = [] ;
    dialog = makeDialog() ;

    put( 'CaptureController' , undefined ) ;
    put( 'devicePixelRatio' , 2 ) ;
    put( 'innerHeight' , 700.4 ) ;
    put( 'innerWidth' , 1200 ) ;
    put( 'isSecureContext' , true ) ;
    put( 'navigator' , { mediaDevices : { getDisplayMedia : options => new Promise( ( give , refuse ) => asked.push( { give , options , refuse } ) ) } } ) ;

    put( 'document' ,
    {
        createElement : tag => tag === 'video'
            ? { play : async () => {} , requestVideoFrameCallback : next => setTimeout( next , 1 ) , videoHeight : 1400 , videoWidth : 2400 }
            : {
                getContext : () => ( { drawImage : () => log.push( `draw, hidden ${ dialog.hidden > 0 }` ) } ) ,
                toBlob     : ( done , type ) => done( new Blob( [ 'x' ] , { type } ) ) ,
            } ,
    } ) ;
} ) ;

afterEach( () => NAMES.forEach( ( name , index ) =>
{
    if ( before[ index ] )
    {
        Object.defineProperty( globalThis , name , before[ index ] ) ;
    }
    else
    {
        delete globalThis[ name ] ;
    }
} ) ) ;

describe( 'canCaptureScreen' , () =>
{
    test( 'a browser that has it, over HTTPS, on a site that allows it' , () =>
    {
        expect( canCaptureScreen() ).toBe( true ) ;

        document.featurePolicy = { allowsFeature : () => false } ;
        expect( canCaptureScreen() ).toBe( false ) ;

        document.featurePolicy = { allowsFeature : () => true } ;
        expect( canCaptureScreen() ).toBe( true ) ;

        put( 'isSecureContext' , false ) ;
        expect( canCaptureScreen() ).toBe( false ) ;
    } ) ;

    test( 'false on a phone that has not got it, and on the server' , () =>
    {
        put( 'navigator' , { mediaDevices : {} } ) ;
        expect( canCaptureScreen() ).toBe( false ) ;

        put( 'navigator' , undefined ) ;
        put( 'document' , undefined ) ;
        expect( canCaptureScreen() ).toBe( false ) ;
    } ) ;
} ) ;

test( 'asks for the page in its real pixels, the whole screen left out' , () =>
{
    expect( screenConstraints() ).toMatchObject( { monitorTypeSurfaces : 'exclude' , preferCurrentTab : true , video : { height : { ideal : 1401 } , width : { ideal : 2400 } } } ) ;
    expect( screenConstraints( true ).monitorTypeSurfaces ).toBe( 'include' ) ;
} ) ;

test( 'hides every dialog around the button, and brings them back once' , () =>
{
    const outer = makeDialog() ;
    const inner = makeDialog( outer ) ;

    const show = hideDialogs( inner ) ;
    expect( [ inner.hidden , outer.hidden ] ).toEqual( [ 2 , 2 ] ) ;

    show() ;
    show() ;
    expect( [ inner.hidden , outer.hidden ] ).toEqual( [ 0 , 0 ] ) ;

    expect( () => hideDialogs( null )() ).not.toThrow() ;
} ) ;

test( 'a browser that cannot hide a part never leaves the dialog out of sight' , () =>
{
    const dialog  = makeDialog() ;
    const animate = dialog.animate ;

    dialog.animate = ( frames , options ) =>
    {
        if ( options.pseudoElement )
        {
            throw new SyntaxError( 'unknown' ) ;
        }

        return animate( frames , options ) ;
    } ;

    const show = hideDialogs( dialog ) ;
    expect( dialog.hidden ).toBe( 1 ) ;

    show() ;
    expect( dialog.hidden ).toBe( 0 ) ;
} ) ;

test( 'a window or a screen is asked for again in its real pixels, a tab is not' , async () =>
{
    put( 'screen' , { height : 900 , width : 1440 } ) ;

    const ask = async displaySurface =>
    {
        const asked = [] ;
        await pictureOfStream( { getVideoTracks : () => [ { applyConstraints : async size => asked.push( size ) , getSettings : () => ( { displaySurface } ) } ] } , 'page' ) ;
        return asked ;
    } ;

    expect( await ask( 'browser' ) ).toEqual( [] ) ;
    expect( await ask( 'monitor' ) ).toEqual( [ { height : { ideal : 1800 } , width : { ideal : 2880 } } ] ) ;
} ) ;

describe( 'useScreenCapture' , () =>
{
    const press = () => ( { currentTarget : dialog } ) ;

    test( 'one picture, without the dialog, then the sharing stops' , async () =>
    {
        const hook = runHook( () => useScreenCapture( { fileName : 'page' } ) ) ;
        expect( hook.current.supported ).toBe( true ) ;

        const taken = hook.current.capture( press() ) ;

        // Asked in the press itself, and the dialog still there while the reader chooses.
        expect( asked.length ).toBe( 1 ) ;
        expect( dialog.hidden ).toBe( 0 ) ;
        expect( hook.current.capturing ).toBe( true ) ;
        expect( await hook.current.capture( press() ) ).toBe( null ) ;
        expect( asked.length ).toBe( 1 ) ;

        asked[ 0 ].give( makeStream() ) ;

        const file = await taken ;

        expect( file.name ).toMatch( /^page-\d{4}-\d{2}-\d{2}-\d{6}\.jpg$/ ) ;
        expect( file.type ).toBe( 'image/jpeg' ) ;
        expect( log ).toEqual( [ 'draw, hidden true' , 'stop, hidden true' ] ) ;
        expect( dialog.hidden ).toBe( 0 ) ;
        expect( hook.current ).toMatchObject( { capturing : false , error : null } ) ;
    } ) ;

    test( 'a refusal is no error, and it can be asked again' , async () =>
    {
        const hook  = runHook( () => useScreenCapture() ) ;
        const taken = hook.current.capture( press() ) ;

        asked[ 0 ].refuse( refusal( 'NotAllowedError' ) ) ;

        expect( await taken ).toBe( null ) ;
        expect( hook.current ).toMatchObject( { capturing : false , error : null } ) ;

        hook.current.capture( press() ) ;
        expect( asked.length ).toBe( 2 ) ;
    } ) ;

    test( 'a failure is said, and the dialog comes back' , async () =>
    {
        const make = document.createElement ;
        document.createElement = tag => ( { ...make( tag ) , videoWidth : 0 } ) ;

        const hook  = runHook( () => useScreenCapture() ) ;
        const taken = hook.current.capture( press() ) ;

        asked[ 0 ].give( makeStream() ) ;

        expect( await taken ).toBe( null ) ;
        expect( hook.current.error ).toBeInstanceOf( Error ) ;
        expect( log ).toEqual( [ 'stop, hidden true' ] ) ;
        expect( dialog.hidden ).toBe( 0 ) ;
    } ) ;

    test( 'accepted after the component has gone : the sharing stops at once' , async () =>
    {
        const hook  = runHook( () => useScreenCapture() ) ;
        const taken = hook.current.capture( press() ) ;

        hook.unmount() ;
        asked[ 0 ].give( makeStream() ) ;

        expect( await taken ).toBe( null ) ;
        expect( log ).toEqual( [ 'stop, hidden false' ] ) ;
    } ) ;

    test( 'gone while the picture is taken : the dialog comes back' , async () =>
    {
        const hook  = runHook( () => useScreenCapture() ) ;
        const taken = hook.current.capture( press() ) ;

        asked[ 0 ].give( makeStream() ) ;
        await settle( 0 ) ;
        hook.unmount() ;

        expect( await taken ).toBe( null ) ;
        expect( dialog.hidden ).toBe( 0 ) ;
    } ) ;

    test( 'nothing is asked where it cannot be done' , async () =>
    {
        put( 'navigator' , { mediaDevices : {} } ) ;

        const hook = runHook( () => useScreenCapture() ) ;

        expect( hook.current.supported ).toBe( false ) ;
        expect( await hook.current.capture( press() ) ).toBe( null ) ;
    } ) ;
} ) ;
