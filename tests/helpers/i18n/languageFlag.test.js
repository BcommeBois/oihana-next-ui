import { describe , expect , test } from 'bun:test' ;

import { existsSync } from 'node:fs' ;

import languageFlag from '../../../src/helpers/i18n/languageFlag' ;

const FLAGS = new URL( '../../../node_modules/flag-icons/flags/4x3/' , import.meta.url ) ;

const EXPECTED =
{
    ar : 'arab' , ca : 'es-ct' , cs : 'cz' , cy : 'gb-wls' , da : 'dk' , de : 'de' , el : 'gr' , en : 'gb' , es : 'es' , et : 'ee' , eu : 'es-pv' ,
    fr : 'fr' , he : 'il' , hi : 'in' , it : 'it' , ja : 'jp' , ko : 'kr' , nb : 'no' , nl : 'nl' , pl : 'pl' , pt : 'pt' , sl : 'si' , sv : 'se' ,
    uk : 'ua' , vi : 'vn' , zh : 'cn' ,
} ;

describe( 'languageFlag' , () =>
{
    test( 'gives the country of a language, and its flag exists' , () =>
    {
        for ( const [ lang , flag ] of Object.entries( EXPECTED ) )
        {
            expect( [ lang , languageFlag( lang ) ] ).toEqual( [ lang , flag ] ) ;
            expect( existsSync( new URL( `${ flag }.svg` , FLAGS ) ) ).toBe( true ) ;
        }
    } ) ;

    test( 'the region wins' , () =>
    {
        expect( languageFlag( 'pt-BR' ) ).toBe( 'br' ) ;
        expect( languageFlag( 'en-US' ) ).toBe( 'us' ) ;
        expect( languageFlag( 'ca-ES' ) ).toBe( 'es' ) ;
    } ) ;

    test( 'null when there is no flag, or no language' , () =>
    {
        for ( const lang of [ 'eo' , 'es-419' , '' , 'not a language' , null , undefined , 12 ] )
        {
            expect( languageFlag( lang ) ).toBeNull() ;
        }
    } ) ;
} ) ;
