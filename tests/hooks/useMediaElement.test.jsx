import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import useMediaElement from '../../src/hooks/useMediaElement' ;

import player from '../../src/@locale/components/player' ;

import { MEDIA_ERRORS }     from '../../src/helpers/players/mediaErrors' ;
import { IDLE_MEDIA_STATE } from '../../src/helpers/players/readMediaState' ;

const Probe = ( { onRead } ) =>
{
    onRead( useMediaElement( { current : null } ) ) ;
    return null ;
} ;

describe( 'useMediaElement' , () =>
{
    test( 'on the server : the idle state, and every action' , () =>
    {
        let media ;

        renderToStaticMarkup( <Probe onRead={ value => { media = value ; } } /> ) ;

        expect( media ).toMatchObject( IDLE_MEDIA_STATE ) ;

        const actions = Object.keys( media ).filter( key => typeof media[ key ] === 'function' ) ;

        expect( actions.sort() ).toEqual(
        [
            'pause' , 'play' , 'retry' , 'seek' , 'setCaption' , 'setMuted' , 'setRate' , 'setVolume' , 'skip' ,
            'toggle' , 'toggleCaptions' , 'toggleFullscreen' , 'toggleMuted' , 'togglePictureInPicture' ,
        ] ) ;
    } ) ;
} ) ;

describe( 'components.player' , () =>
{
    test( 'the same texts in both languages, one per error' , () =>
    {
        expect( Object.keys( player.fr ).sort() ).toEqual( Object.keys( player.en ).sort() ) ;

        for ( const { errors } of Object.values( player ) )
        {
            expect( Object.keys( errors ).sort() ).toEqual( Object.values( MEDIA_ERRORS ).sort() ) ;
        }
    } ) ;
} ) ;
