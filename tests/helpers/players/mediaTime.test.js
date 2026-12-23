import { describe , expect , test } from 'bun:test' ;

import formatMediaTime from '../../../src/helpers/players/formatMediaTime' ;
import spokenMediaTime from '../../../src/helpers/players/spokenMediaTime' ;

describe( 'formatMediaTime' , () =>
{
    test.each(
    [
        [ 0 , '0:00' ] ,
        [ 33 , '0:33' ] ,
        [ 59.99 , '0:59' ] ,
        [ 250.4 , '4:10' ] ,
        [ 3723 , '1:02:03' ] ,
        [ null , '--:--' ] ,
        [ Number.NaN , '--:--' ] ,
        [ Number.POSITIVE_INFINITY , '--:--' ] ,
        [ -1 , '--:--' ] ,
    ] )( '%p : %p' , ( seconds , text ) =>
    {
        expect( formatMediaTime( seconds ) ).toBe( text ) ;
    } ) ;

    test( 'the position in a long film shows its hours from the start' , () =>
    {
        expect( formatMediaTime( 12 , 7200 ) ).toBe( '0:00:12' ) ;
        expect( formatMediaTime( 12 , 100 ) ).toBe( '0:12' ) ;
        expect( formatMediaTime( 12 , null ) ).toBe( '0:12' ) ;
    } ) ;
} ) ;

describe( 'spokenMediaTime' , () =>
{
    test.each(
    [
        [ 0 , 'en' , '0 seconds' ] ,
        [ 1 , 'en' , '1 second' ] ,
        [ 83 , 'en' , '1 minute 23 seconds' ] ,
        [ 83 , 'fr' , '1 minute 23 secondes' ] ,
        [ 7200 , 'fr' , '2 heures' ] ,
        [ 3723 , 'en' , '1 hour 2 minutes 3 seconds' ] ,
        [ null , 'en' , '' ] ,
    ] )( '%p in %p : %p' , ( seconds , locale , text ) =>
    {
        expect( spokenMediaTime( seconds , locale ).replace( /\s/g , ' ' ) ).toBe( text ) ;
    } ) ;
} ) ;
