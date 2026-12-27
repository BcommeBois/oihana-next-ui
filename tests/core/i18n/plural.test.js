import { describe , expect , test } from 'bun:test' ;

import pluralCategory from '../../../src/core/i18n/pluralCategory' ;
import pluralForm     from '../../../src/core/i18n/pluralForm' ;

describe( 'pluralCategory' , () =>
{
    test( 'French : 0 and 1 are singular' , () =>
    {
        expect( pluralCategory( 0 , 'fr' ) ).toBe( 'one' ) ;
        expect( pluralCategory( 1 , 'fr' ) ).toBe( 'one' ) ;
        expect( pluralCategory( 1.5 , 'fr' ) ).toBe( 'one' ) ;
        expect( pluralCategory( 2 , 'fr' ) ).toBe( 'other' ) ;
    } ) ;

    test( 'English : 1 alone is singular' , () =>
    {
        expect( pluralCategory( 0 , 'en' ) ).toBe( 'other' ) ;
        expect( pluralCategory( 1 , 'en' ) ).toBe( 'one' ) ;
        expect( pluralCategory( 2 , 'en' ) ).toBe( 'other' ) ;
    } ) ;

    test( 'Polish : three forms' , () =>
    {
        expect( pluralCategory( 1 , 'pl' ) ).toBe( 'one' ) ;
        expect( pluralCategory( 3 , 'pl' ) ).toBe( 'few' ) ;
        expect( pluralCategory( 5 , 'pl' ) ).toBe( 'many' ) ;
        expect( pluralCategory( 22 , 'pl' ) ).toBe( 'few' ) ;
    } ) ;

    test( 'Arabic : six forms' , () =>
    {
        expect( [ 0 , 1 , 2 , 3 , 11 , 100 ].map( count => pluralCategory( count , 'ar' ) ) )
            .toEqual( [ 'zero' , 'one' , 'two' , 'few' , 'many' , 'other' ] ) ;
    } ) ;

    test( 'a regional tag follows its language' , () =>
    {
        expect( pluralCategory( 0 , 'fr-CA' ) ).toBe( 'one' ) ;
        expect( pluralCategory( 0 , 'en-GB' ) ).toBe( 'other' ) ;
    } ) ;

    test( 'falls back on the English rule for a tag that cannot be read' , () =>
    {
        expect( pluralCategory( 0 , 'not a tag!' ) ).toBe( 'other' ) ;
        expect( pluralCategory( 1 , 'not a tag!' ) ).toBe( 'one' ) ;
    } ) ;

    test( 'answers with the machine’s language when none is given' , () =>
    {
        expect( [ 'zero' , 'one' , 'two' , 'few' , 'many' , 'other' ] ).toContain( pluralCategory( 1 ) ) ;
    } ) ;
} ) ;

describe( 'pluralForm' , () =>
{
    const forms = { one : '{0} média' , other : '{0} médias' } ;

    test( 'the form of the category' , () =>
    {
        expect( pluralForm( forms , 0 , { lang : 'fr' } ) ).toBe( '{0} média' ) ;
        expect( pluralForm( forms , 1 , { lang : 'fr' } ) ).toBe( '{0} média' ) ;
        expect( pluralForm( forms , 2 , { lang : 'fr' } ) ).toBe( '{0} médias' ) ;
        expect( pluralForm( forms , 0 , { lang : 'en' } ) ).toBe( '{0} médias' ) ;
    } ) ;

    test( 'other when the category has no form' , () =>
    {
        expect( pluralForm( forms , 3 , { lang : 'pl' } ) ).toBe( '{0} médias' ) ;
        expect( pluralForm( { other : 'x' } , 1 , { lang : 'fr' } ) ).toBe( 'x' ) ;
    } ) ;

    test( 'a language with more forms reads them' , () =>
    {
        const polish = { one : 'plik' , few : 'pliki' , many : 'plików' , other : 'pliku' } ;

        expect( [ 1 , 3 , 5 , 1.5 ].map( count => pluralForm( polish , count , { lang : 'pl' } ) ) )
            .toEqual( [ 'plik' , 'pliki' , 'plików' , 'pliku' ] ) ;
    } ) ;

    test( 'a plain text is the form of every count' , () =>
    {
        expect( pluralForm( '{0} file(s)' , 1 , { lang : 'fr' , fallback : 'y' } ) ).toBe( '{0} file(s)' ) ;
        expect( pluralForm( '{0} file(s)' , 5 ) ).toBe( '{0} file(s)' ) ;
    } ) ;

    test( 'the fallback when nothing fits' , () =>
    {
        expect( pluralForm( { one : 'x' } , 2 , { lang : 'fr' , fallback : 'y' } ) ).toBe( 'y' ) ;
        expect( pluralForm( undefined , 2 , { fallback : 'y' } ) ).toBe( 'y' ) ;
        expect( pluralForm( { one : 3 , other : 4 } , 1 , { lang : 'fr' , fallback : 'y' } ) ).toBe( 'y' ) ;
        expect( pluralForm( null , 2 ) ).toBe( '' ) ;
    } ) ;
} ) ;
