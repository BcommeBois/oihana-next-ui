import { describe , expect , test } from 'bun:test' ;

import fillLocales    from '../../../src/core/i18n/fillLocales' ;
import hasLocaleText  from '../../../src/core/i18n/hasLocaleText' ;
import isEmptyLocales from '../../../src/core/i18n/isEmptyLocales' ;
import isLocaleMap    from '../../../src/core/i18n/isLocaleMap' ;
import pickLocales    from '../../../src/core/i18n/pickLocales' ;
import seedLocales    from '../../../src/core/i18n/seedLocales' ;

const LANGS = [ 'fr' , 'en' ] ;

describe( 'isLocaleMap' , () =>
{
    test( 'a plain object only' , () =>
    {
        expect( isLocaleMap( {} ) ).toBe( true ) ;
        expect( isLocaleMap( null ) ).toBe( false ) ;
        expect( isLocaleMap( [] ) ).toBe( false ) ;
        expect( isLocaleMap( 'Bois' ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'pickLocales' , () =>
{
    test( 'keeps the languages allowed, a string or null each' , () =>
    {
        expect( pickLocales( { fr : 'Bois' , en : null , de : 'Holz' , it : 3 } , LANGS ) ).toEqual( { fr : 'Bois' , en : null } ) ;
    } ) ;

    test( 'drops a value that is neither a string nor null' , () =>
    {
        expect( pickLocales( { fr : 3 , en : undefined } , LANGS ) ).toBeUndefined() ;
        expect( pickLocales( { fr : { text : 'x' } , en : 'Wood' } , LANGS ) ).toEqual( { en : 'Wood' } ) ;
    } ) ;

    test( 'leaves out a language not named, and keeps strings as they are' , () =>
    {
        expect( pickLocales( { fr : ' Bois ' } , LANGS ) ).toEqual( { fr : ' Bois ' } ) ;
        expect( pickLocales( { fr : '' } , LANGS ) ).toEqual( { fr : '' } ) ;
    } ) ;

    test( 'gives undefined when nothing is left or nothing can be read' , () =>
    {
        expect( pickLocales( { de : 'Holz' } , LANGS ) ).toBeUndefined() ;
        expect( pickLocales( {} , LANGS ) ).toBeUndefined() ;
        expect( pickLocales( null , LANGS ) ).toBeUndefined() ;
        expect( pickLocales( 'Bois' , LANGS ) ).toBeUndefined() ;
        expect( pickLocales( [ 'Bois' ] , LANGS ) ).toBeUndefined() ;
        expect( pickLocales( { fr : 'Bois' } , undefined ) ).toBeUndefined() ;
    } ) ;

    test( 'ignores what the prototype carries' , () =>
    {
        const map = Object.create( { fr : 'inherited' } ) ;
        map.en = 'Wood' ;

        expect( pickLocales( map , LANGS ) ).toEqual( { en : 'Wood' } ) ;
    } ) ;
} ) ;

describe( 'seedLocales' , () =>
{
    test( 'one string per language, empty when missing' , () =>
    {
        expect( seedLocales( { fr : 'Bois' , en : null , de : 'Holz' } , LANGS ) ).toEqual( { fr : 'Bois' , en : '' } ) ;
        expect( seedLocales( undefined , LANGS ) ).toEqual( { fr : '' , en : '' } ) ;
        expect( seedLocales( { fr : 3 } , LANGS ) ).toEqual( { fr : '' , en : '' } ) ;
        expect( seedLocales( { fr : 'Bois' } , undefined ) ).toEqual( {} ) ;
    } ) ;
} ) ;

describe( 'fillLocales' , () =>
{
    test( 'every language, an empty one as null, trimmed by default' , () =>
    {
        expect( fillLocales( { fr : ' Bois ' , en : '' } , LANGS ) ).toEqual( { fr : 'Bois' , en : null } ) ;
        expect( fillLocales( { fr : '   ' } , LANGS ) ).toEqual( { fr : null , en : null } ) ;
        expect( fillLocales( undefined , LANGS ) ).toEqual( { fr : null , en : null } ) ;
    } ) ;

    test( 'keeps the spaces when asked' , () =>
    {
        expect( fillLocales( { fr : ' Bois ' , en : ' ' } , LANGS , { trim : false } ) ).toEqual( { fr : ' Bois ' , en : ' ' } ) ;
    } ) ;

    test( 'is the opposite of seedLocales' , () =>
    {
        const stored = { fr : 'Bois' , en : null } ;

        expect( fillLocales( seedLocales( stored , LANGS ) , LANGS ) ).toEqual( stored ) ;
    } ) ;
} ) ;

describe( 'isEmptyLocales' , () =>
{
    test( 'no text in any language looked at' , () =>
    {
        expect( isEmptyLocales( { fr : '  ' , en : null } , LANGS ) ).toBe( true ) ;
        expect( isEmptyLocales( { fr : '' , en : 'Wood' } , LANGS ) ).toBe( false ) ;
        expect( isEmptyLocales( { de : 'Holz' } , LANGS ) ).toBe( true ) ;
        expect( isEmptyLocales( null , LANGS ) ).toBe( true ) ;
        expect( isEmptyLocales( { fr : 'Bois' } , undefined ) ).toBe( true ) ;
    } ) ;
} ) ;

describe( 'hasLocaleText' , () =>
{
    test( 'a string that is not blank' , () =>
    {
        expect( hasLocaleText( 'Bois' ) ).toBe( true ) ;
        expect( hasLocaleText( '  ' ) ).toBe( false ) ;
    } ) ;

    test( 'a table with one language that is not blank' , () =>
    {
        expect( hasLocaleText( { fr : '' , en : 'Wood' } ) ).toBe( true ) ;
        expect( hasLocaleText( { fr : ' ' , en : null } ) ).toBe( false ) ;
        expect( hasLocaleText( {} ) ).toBe( false ) ;
    } ) ;

    test( 'nothing else' , () =>
    {
        expect( hasLocaleText( null ) ).toBe( false ) ;
        expect( hasLocaleText( undefined ) ).toBe( false ) ;
        expect( hasLocaleText( 3 ) ).toBe( false ) ;
        expect( hasLocaleText( [ 'Bois' ] ) ).toBe( false ) ;
    } ) ;
} ) ;
