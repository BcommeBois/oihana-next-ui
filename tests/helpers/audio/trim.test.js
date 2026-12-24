import { describe , expect , test } from 'bun:test' ;

import formatTrimTime             from '../../../src/helpers/audio/trim/formatTrimTime' ;
import moveTrim , { END , START } from '../../../src/helpers/audio/trim/moveTrim' ;
import parseTrimTime              from '../../../src/helpers/audio/trim/parseTrimTime' ;

const LIMITS = { duration : 33 , min : 1 } ;

describe( 'moveTrim' , () =>
{
    test( 'an edge stays in the sound, and away from the other one' , () =>
    {
        const range = { end : 10 , start : 4 } ;

        expect( moveTrim( range , START , 5 , LIMITS ) ).toEqual( { end : 10 , start : 5 } ) ;
        expect( moveTrim( range , START , -3 , LIMITS ) ).toEqual( { end : 10 , start : 0 } ) ;
        expect( moveTrim( range , START , 12 , LIMITS ) ).toEqual( { end : 10 , start : 9 } ) ;
        expect( moveTrim( range , END , 60 , LIMITS ) ).toEqual( { end : 33 , start : 4 } ) ;
        expect( moveTrim( range , END , 0 , LIMITS ) ).toEqual( { end : 5 , start : 4 } ) ;
    } ) ;
} ) ;

describe( 'the times of an extract' , () =>
{
    test( 'written to the tenth, in the language of the page' , () =>
    {
        expect( formatTrimTime( 3.24 ) ).toBe( '0:03.2' ) ;
        expect( formatTrimTime( 59.97 , ',' ) ).toBe( '1:00,0' ) ;
        expect( formatTrimTime( 3725.5 ) ).toBe( '1:02:05.5' ) ;
    } ) ;

    test( 'read as they are typed, and back from what is written' , () =>
    {
        expect( [ '3' , '3,2' , ' 1:03.2 ' , '1:02:03' , '3.' ].map( parseTrimTime ) ).toEqual( [ 3 , 3.2 , 63.2 , 3723 , 3 ] ) ;
        expect( [ '' , 'a' , '1:' , '1:2:3:4' , '-3' ].map( parseTrimTime ) ).toEqual( [ null , null , null , null , null ] ) ;
        expect( parseTrimTime( formatTrimTime( 125.7 , ',' ) ) ).toBeCloseTo( 125.7 , 5 ) ;
    } ) ;
} ) ;
