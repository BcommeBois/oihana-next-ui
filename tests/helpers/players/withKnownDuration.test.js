import { describe , expect , test } from 'bun:test' ;

import withKnownDuration from '../../../src/helpers/players/withKnownDuration' ;

import { IDLE_MEDIA_STATE } from '../../../src/helpers/players/readMediaState' ;

describe( 'withKnownDuration' , () =>
{
    const make = state =>
    {
        const asked = [] ;

        return { asked , media : { ...IDLE_MEDIA_STATE , seek : at => asked.push( at ) , skip : by => asked.push( `skip ${ by }` ) , ...state } } ;
    } ;

    test( 'the length given is used until the file gives its own' , () =>
    {
        expect( withKnownDuration( make().media , 33 ).duration ).toBe( 33 ) ;

        const { media } = make( { duration : 12 , ready : true } ) ;

        expect( withKnownDuration( media , 33 ) ).toBe( media ) ;
    } ) ;

    test.each( [ undefined , null , 0 , -3 , Number.NaN , Number.POSITIVE_INFINITY , '33' ] )( '%p changes nothing' , wrong =>
    {
        const { media } = make() ;

        expect( withKnownDuration( media , wrong ) ).toBe( media ) ;
    } ) ;

    test( 'before the file is loaded, a jump stays within the length' , () =>
    {
        const { asked , media } = make( { currentTime : 30 } ) ;

        const known = withKnownDuration( media , 33 ) ;

        known.seek( 12 ) ;
        known.seek( 50 ) ;
        known.skip( 10 ) ;
        known.skip( -5 ) ;

        expect( asked ).toEqual( [ 12 , 33 , 33 , 25 ] ) ;
    } ) ;

    test( 'a file without a length moves by itself' , () =>
    {
        const { asked , media } = make( { currentTime : 30 , ready : true } ) ;

        withKnownDuration( media , 33 ).skip( 10 ) ;

        expect( asked ).toEqual( [ 'skip 10' ] ) ;
    } ) ;
} ) ;
