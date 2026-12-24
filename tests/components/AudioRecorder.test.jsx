import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import audioRecorder from '../../src/@locale/components/audioRecorder' ;

import AudioRecorder from '../../src/components/media/AudioRecorder' ;
import LiveWaveform  from '../../src/components/media/recorder/LiveWaveform' ;

import { RECORDER_STATUS } from '../../src/hooks/useAudioRecorder' ;

import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;
import { FakeRecorder }          from '../support/recorder' ;

const render = element => renderToStaticMarkup( withLocale( { components : { audioRecorder : audioRecorder.fr } } , element ) ) ;

const NOTE = { duration : 3 , file : new File( [ 'voice' ] , 'note.m4a' , { type : 'audio/mp4' } ) , peaks : [ 0 , 1 ] } ;

describe( 'AudioRecorder' , () =>
{
    test( 'a button at first, the note once there is one' , () =>
    {
        const empty = render( <AudioRecorder label="Message" name="note" /> ) ;

        expect( empty ).toContain( 'Enregistrer' ) ;
        expect( empty ).toContain( 'type="file"' ) ;
        expect( empty ).not.toContain( 'Refaire' ) ;

        const full = render( <AudioRecorder defaultValue={ NOTE } /> ) ;

        expect( full ).toContain( 'aria-label="Note vocale"' ) ;
        expect( full ).toContain( 'Refaire' ) ;
        expect( full ).toContain( 'Supprimer' ) ;
        expect( full ).not.toContain( 'type="file"' ) ;
    } ) ;

    test( 'every failure has a sentence in both languages' , () =>
    {
        const { BUSY , DENIED , ERROR , INSECURE , NO_DEVICE , UNSUPPORTED } = RECORDER_STATUS ;

        for ( const { errors } of Object.values( audioRecorder ) )
        {
            expect( Object.keys( errors ).sort() ).toEqual( [ BUSY , DENIED , ERROR , INSECURE , NO_DEVICE , UNSUPPORTED ].sort() ) ;
        }
    } ) ;

    test( 'the bars come from the right' , () =>
    {
        const html = render( <LiveWaveform levels={ [ 0.5 , 1 ] } /> ) ;

        expect( html ).toContain( 'viewBox="0 0 48 100"' ) ;
        expect( html ).toContain( 'M0.5 49.5v1.0' ) ;
        expect( html ).toContain( 'M46.5 28.0v44.0M47.5 6.0v88.0' ) ;
    } ) ;
} ) ;

describe( 'AudioRecorder : onStatus' , () =>
{
    const { DENIED , IDLE , PAUSED , RECORDING , STARTING } = RECORDER_STATUS ;

    const NAMES = [ 'MediaRecorder' , 'document' , 'isSecureContext' , 'navigator' ] ;

    const before = NAMES.map( name => Object.getOwnPropertyDescriptor( globalThis , name ) ) ;

    const put = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

    const wait = ( delay = 5 ) => new Promise( resolve => setTimeout( resolve , delay ) ) ;

    const NOTE_GIVEN = 'note' ;

    let answer ;
    let field ;
    let heard ;

    const show = props =>
    {
        // Functions of the render, as a page writes them.
        field = runHook( () => AudioRecorder(
        {
            onChange : note => heard.push( note ? NOTE_GIVEN : null ) ,
            onStatus : status => heard.push( status ) ,
            ...props ,
        } ) , undefined , { batched : true } ) ;
    } ;

    const press = async label =>
    {
        findElement( field.current , ( { props } ) => props.children === label && props.onClick ).props.onClick() ;
        await wait() ;
    } ;

    beforeEach( () =>
    {
        heard  = [] ;
        answer = async () =>
        {
            const track = Object.assign( new EventTarget() , { stop : () => {} } ) ;
            return { getTracks : () => [ track ] } ;
        } ;

        put( 'MediaRecorder' , FakeRecorder ) ;
        put( 'document' , Object.assign( new EventTarget() , { visibilityState : 'visible' } ) ) ;
        put( 'isSecureContext' , true ) ;
        put( 'navigator' , { mediaDevices : { getUserMedia : () => answer() } } ) ;
    } ) ;

    afterEach( () =>
    {
        field.unmount() ;

        NAMES.forEach( ( name , rank ) =>
        {
            if ( before[ rank ] )
            {
                Object.defineProperty( globalThis , name , before[ rank ] ) ;
            }
            else
            {
                delete globalThis[ name ] ;
            }
        } ) ;
    } ) ;

    test( 'a note : each status once, and the note before idle' , async () =>
    {
        show() ;
        await wait() ;
        expect( heard ).toEqual( [] ) ;

        await press( 'Record' ) ;

        // The voice is measured, and drawn again, all this time.
        await wait( 250 ) ;
        expect( heard ).toEqual( [ STARTING , RECORDING ] ) ;

        await press( 'Finish' ) ;
        expect( heard ).toEqual( [ STARTING , RECORDING , NOTE_GIVEN , IDLE ] ) ;
    } ) ;

    test( 'paused, then cancelled : no note' , async () =>
    {
        show() ;

        await press( 'Record' ) ;
        await press( 'Pause' ) ;
        await press( 'Resume' ) ;
        await press( 'Cancel' ) ;

        expect( heard ).toEqual( [ STARTING , RECORDING , PAUSED , RECORDING , IDLE ] ) ;
    } ) ;

    test( 'the microphone refused, then closed' , async () =>
    {
        answer = async () => { throw Object.assign( new Error() , { name : 'NotAllowedError' } ) ; } ;

        show() ;

        await press( 'Record' ) ;
        expect( heard ).toEqual( [ STARTING , DENIED ] ) ;

        await press( 'Close' ) ;
        expect( heard ).toEqual( [ STARTING , DENIED , IDLE ] ) ;
    } ) ;

    test( 'the longest length reached' , async () =>
    {
        show( { maxDuration : 0.15 } ) ;

        await press( 'Record' ) ;
        await wait( 400 ) ;

        expect( heard ).toEqual( [ STARTING , RECORDING , NOTE_GIVEN , IDLE ] ) ;
    } ) ;

    test( 'done again : the former note is not taken away' , async () =>
    {
        show( { defaultValue : NOTE } ) ;

        await press( 'Do it again' ) ;
        await press( 'Finish' ) ;

        expect( heard ).toEqual( [ STARTING , RECORDING , NOTE_GIVEN , IDLE ] ) ;
    } ) ;

    test( 'taken out of the page in the middle : the page is not left waiting' , async () =>
    {
        show() ;

        await press( 'Record' ) ;
        field.unmount() ;
        await wait() ;

        expect( heard ).toEqual( [ STARTING , RECORDING , IDLE ] ) ;
    } ) ;
} ) ;
