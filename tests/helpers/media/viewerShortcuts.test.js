import { describe , expect , test } from 'bun:test' ;

import albumKey       from '../../../src/helpers/keyboard/albumKey' ;
import handleTextSizeKey from '../../../src/helpers/keyboard/handleTextSizeKey' ;
import scrollWithKey  from '../../../src/helpers/keyboard/scrollWithKey' ;
import handlePdfKey   from '../../../src/helpers/pdf/handlePdfKey' ;
import playerKeyAction from '../../../src/helpers/players/playerKeyAction' ;

import viewerShortcuts , { COMMAND_KEY } from '../../../src/helpers/media/viewerShortcuts' ;

const ALL = { album : true , captions : true , info : true , textSize : true } ;

const namesOf = ( kind , options ) => viewerShortcuts( kind , options ).map( ( { name } ) => name ) ;

const eventOf = key => ( { key , preventDefault : () => {} , target : { tagName : 'SECTION' } } ) ;

const noop = () => {} ;

const reader = { goTo : noop , openSearch : noop , page : 1 , rotate : noop , toggleFullscreen : noop , zoomIn : noop , zoomOut : noop } ;

const PLAYER = [ 'bounds' , 'captions' , 'mute' , 'play' , 'skip' , 'skipMore' , 'tenths' , 'volume' ] ;

const SCROLLER = { clientHeight : 100 , scrollHeight : 500 , scrollTo : noop , scrollTop : 0 } ;

const READER = [ 'pageEnds' , 'pages' , 'rotate' , 'zoom' ] ;

const SIZE = [ 'textNormal' , 'textSize' ] ;

const TEXT = [ 'bounds' , 'scroll' , 'scrollPages' ] ;

describe( 'viewerShortcuts' , () =>
{
    test( 'only what does something for the file shown' , () =>
    {
        expect( namesOf( 'image' , ALL ) ).toEqual( [ 'files' , 'ends' , 'zoom' , 'fit' , 'info' , 'fullscreen' , 'exit' , 'help' ] ) ;
        expect( namesOf( 'image' , { fullscreen : false , zoom : false } ) ).toEqual( [ 'help' ] ) ;
        expect( namesOf( 'file' ) ).toEqual( [ 'fullscreen' , 'exit' , 'help' ] ) ;

        expect( namesOf( 'video' ) ).not.toContain( 'captions' ) ;
        expect( namesOf( 'video' , ALL ) ).toContain( 'captions' ) ;
        expect( namesOf( 'audio' , ALL ) ).not.toContain( 'captions' ) ;
    } ) ;

    test( 'in an album, the arrows and the ends are those of the files' , () =>
    {
        expect( namesOf( 'video' , ALL ) ).toEqual( expect.arrayContaining( [ 'files' , 'ends' ] ) ) ;
        expect( namesOf( 'video' , ALL ) ).not.toContain( 'skip' ) ;
        expect( namesOf( 'video' ) ).toEqual( expect.arrayContaining( [ 'skip' , 'bounds' ] ) ) ;
        expect( namesOf( 'pdf' , ALL ) ).not.toContain( 'ends' ) ;
        expect( namesOf( 'text' , ALL ) ).toEqual( [ 'files' , 'scroll' , 'scrollPages' , 'bounds' , 'textSize' , 'textNormal' , 'info' , 'fullscreen' , 'exit' , 'help' ] ) ;
        expect( namesOf( 'text' ) ).not.toContain( 'textSize' ) ;
    } ) ;

    test.each( [ 'audio' , 'video' , 'pdf' , 'image' , 'text' ] )( 'no key said for a %s does nothing' , kind =>
    {
        for ( const options of [ ALL , { captions : true } ] )
        {
            for ( const { keys , name } of viewerShortcuts( kind , options ) )
            {
                for ( const key of keys.filter( value => value !== COMMAND_KEY ) )
                {
                    if ( name === 'files' || name === 'ends' )
                    {
                        expect( albumKey( eventOf( key ) ) ).not.toBeNull() ;
                    }
                    else if ( kind === 'text' && TEXT.includes( name ) )
                    {
                        expect( scrollWithKey( eventOf( key ) , SCROLLER ) ).toBe( true ) ;
                    }
                    else if ( kind === 'text' && SIZE.includes( name ) )
                    {
                        expect( handleTextSizeKey( eventOf( key ) , { enlarge : noop , reduce : noop , reset : noop } ) ).toBe( true ) ;
                    }
                    else if ( PLAYER.includes( name ) )
                    {
                        expect( playerKeyAction( eventOf( key ) ) ).not.toBeNull() ;
                    }
                    else if ( kind === 'pdf' && READER.includes( name ) )
                    {
                        expect( handlePdfKey( eventOf( key ) , reader ) ).toBe( true ) ;
                    }
                }
            }
        }
    } ) ;
} ) ;
