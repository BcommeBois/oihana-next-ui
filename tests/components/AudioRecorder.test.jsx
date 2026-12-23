import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import audioRecorder from '../../src/@locale/components/audioRecorder' ;

import AudioRecorder from '../../src/components/media/AudioRecorder' ;
import LiveWaveform  from '../../src/components/media/recorder/LiveWaveform' ;

import { RECORDER_STATUS } from '../../src/hooks/useAudioRecorder' ;

import { withLocale } from '../support/locale' ;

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
