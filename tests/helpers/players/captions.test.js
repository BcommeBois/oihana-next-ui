import { describe , expect , test } from 'bun:test' ;

import captionLine   from '../../../src/helpers/players/captionLine' ;
import placeCaptions from '../../../src/helpers/players/placeCaptions' ;

const cue = ( text , line = 'auto' ) => ( { line , text } ) ;

describe( 'captionLine' , () =>
{
    test( 'counted from the bottom, above what is covered' , () =>
    {
        expect( captionLine( 80 , 400 ) ).toBe( -5 ) ;
        expect( captionLine( 80 , 1000 ) ).toBe( -3 ) ;
    } ) ;

    test( 'nothing covered, or no image yet : where the browser puts it' , () =>
    {
        expect( captionLine( 0 , 400 ) ).toBe( 'auto' ) ;
        expect( captionLine( 80 , 0 ) ).toBe( 'auto' ) ;
    } ) ;
} ) ;

describe( 'placeCaptions' , () =>
{
    test( 'lifted, one of two lines starts a line higher, then all come back' , () =>
    {
        const cues = [ cue( 'One' ) , cue( 'One\ntwo' ) ] ;

        placeCaptions( { cues } , -5 ) ;
        expect( cues.map( ( { line } ) => line ) ).toEqual( [ -5 , -6 ] ) ;

        placeCaptions( { cues } , 'auto' ) ;
        expect( cues.map( ( { line } ) => line ) ).toEqual( [ 'auto' , 'auto' ] ) ;
    } ) ;

    test( 'one whose file asks for a place keeps it' , () =>
    {
        const cues = [ cue( 'Top' , 0 ) ] ;

        placeCaptions( { cues } , -5 ) ;
        placeCaptions( { cues } , 'auto' ) ;

        expect( cues[ 0 ].line ).toBe( 0 ) ;
    } ) ;

    test( 'a file not read yet' , () =>
    {
        expect( () => placeCaptions( { cues : null } , -5 ) ).not.toThrow() ;
        expect( () => placeCaptions( null , -5 ) ).not.toThrow() ;
    } ) ;
} ) ;
