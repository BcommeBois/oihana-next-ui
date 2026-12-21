import { describe , expect , test } from 'bun:test' ;

import generatePassword , { READABLE_ALPHABET } from '../../../src/helpers/passwords/generatePassword' ;

describe( 'generatePassword' , () =>
{
    test( 'three groups of four, without a character that reads as another' , () =>
    {
        for ( let i = 0 ; i < 200 ; i++ )
        {
            expect( generatePassword() ).toMatch( /^[^-]{4}-[^-]{4}-[^-]{4}$/ ) ;
            expect( generatePassword() ).not.toMatch( /[0Oo1Il5Ss]/ ) ;
        }
    } ) ;

    test( 'the groups, their length, the separator and the alphabet are the caller’s' , () =>
    {
        expect( generatePassword( { alphabet : 'ab' , groups : 2 , length : 3 , separator : ' ' } ) ).toMatch( /^[ab]{3} [ab]{3}$/ ) ;
        expect( generatePassword( { groups : 1 , length : 500 } ) ).toHaveLength( 500 ) ;
    } ) ;

    test( 'every character comes out, about as often as the others' , () =>
    {
        const counts = {} ;

        for ( const char of generatePassword( { groups : 1 , length : 52_000 } ) )
        {
            counts[ char ] = ( counts[ char ] ?? 0 ) + 1 ;
        }

        expect( Object.keys( counts ).sort().join( '' ) ).toBe( [ ...READABLE_ALPHABET ].sort().join( '' ) ) ;
        expect( Math.min( ...Object.values( counts ) ) ).toBeGreaterThan( 750 ) ;
        expect( Math.max( ...Object.values( counts ) ) ).toBeLessThan( 1_250 ) ;
    } ) ;

    test( 'what cannot make a password is refused' , () =>
    {
        for ( const options of [ { alphabet : '' } , { alphabet : 'a' } , { groups : 0 } , { length : -1 } , { length : 2.5 } ] )
        {
            expect( () => generatePassword( options ) ).toThrow( RangeError ) ;
        }
    } ) ;
} ) ;
