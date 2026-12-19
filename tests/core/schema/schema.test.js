import { describe , expect , test } from 'bun:test' ;

import addressRows       from '../../../src/core/schema/addressRows' ;
import contactRows       from '../../../src/core/schema/contactRows' ;
import hasAdditionalFlag from '../../../src/core/schema/hasAdditionalFlag' ;
import mapsHref          from '../../../src/core/schema/mapsHref' ;
import personName        from '../../../src/core/schema/personName' ;
import postalLine        from '../../../src/core/schema/postalLine' ;

import { CONTACT_TYPES } from '../../../src/core/schema/contactTypes' ;

describe( 'personName' , () =>
{
    test( 'the name first, then the given and family names' , () =>
    {
        expect( personName( { name : 'A. Lovelace' , givenName : 'Ada' } ) ).toBe( 'A. Lovelace' ) ;
        expect( personName( { givenName : 'Ada' , familyName : 'Lovelace' } ) ).toBe( 'Ada Lovelace' ) ;
        expect( personName( { name : '  ' , familyName : 'Lovelace' } ) ).toBe( 'Lovelace' ) ;
        expect( personName( { givenName : ' Ada ' , familyName : '' } ) ).toBe( 'Ada' ) ;
    } ) ;

    test( 'the parts alone when asked' , () =>
    {
        expect( personName( { name : 'ada42' , givenName : 'Ada' , familyName : 'Lovelace' } , { useName : false } ) ).toBe( 'Ada Lovelace' ) ;
        expect( personName( { name : 'ada42' } , { useName : false } ) ).toBe( '' ) ;
    } ) ;

    test( 'an empty string for nothing' , () =>
    {
        expect( personName( null ) ).toBe( '' ) ;
        expect( personName( {} ) ).toBe( '' ) ;
        expect( personName( { name : 42 , givenName : [ 'Ada' ] } ) ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'postalLine' , () =>
{
    test( 'street, then postal code and locality' , () =>
    {
        expect( postalLine( { streetAddress : '12 Rue des Lilas' , postalCode : '75011' , addressLocality : 'Paris' } ) ).toBe( '12 Rue des Lilas, 75011 Paris' ) ;
        expect( postalLine( { streetAddress : '12 Rue des Lilas' } ) ).toBe( '12 Rue des Lilas' ) ;
        expect( postalLine( { postalCode : ' 75011 ' , addressLocality : 'Paris' } ) ).toBe( '75011 Paris' ) ;
        expect( postalLine( null ) ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'addressRows' , () =>
{
    test( 'one row per field with text, in reading order' , () =>
    {
        const rows = addressRows(
        {
            addressCountry  : 'France' ,
            addressLocality : 'Paris' ,
            extendedAddress : '  ' ,
            streetAddress   : '12 Rue des Lilas' ,
        } ) ;

        expect( rows ).toEqual(
        [
            { key : 'streetAddress'   , label : 'Address' , value : '12 Rue des Lilas' } ,
            { key : 'addressLocality' , label : 'City'    , value : 'Paris' } ,
            { key : 'addressCountry'  , label : 'Country' , value : 'France' } ,
        ] ) ;
    } ) ;

    test( 'the labels given' , () =>
    {
        expect( addressRows( { name : 'Atelier' , postalCode : '75011' } , { name : 'Nom' , postalCode : 'Code postal' } ) ).toEqual(
        [
            { key : 'name'       , label : 'Nom'         , value : 'Atelier' } ,
            { key : 'postalCode' , label : 'Code postal' , value : '75011' } ,
        ] ) ;
    } ) ;

    test( 'nothing without an address' , () =>
    {
        expect( addressRows( null ) ).toEqual( [] ) ;
        expect( addressRows( 'Paris' ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'contactRows' , () =>
{
    test( 'the address first, then each contact point' , () =>
    {
        const rows = contactRows(
        {
            address      : { telephone : '01 23 45 67 89' , email : 'shop@example.com' } ,
            contactPoint : [ { mobile : '06 12 34 56 78' } , { faxNumber : '01 98 76 54 32' } ] ,
        } ) ;

        expect( rows.map( row => [ row.type , row.value ] ) ).toEqual(
        [
            [ CONTACT_TYPES.PHONE  , '01 23 45 67 89' ] ,
            [ CONTACT_TYPES.EMAIL  , 'shop@example.com' ] ,
            [ CONTACT_TYPES.MOBILE , '06 12 34 56 78' ] ,
            [ CONTACT_TYPES.FAX    , '01 98 76 54 32' ] ,
        ] ) ;
    } ) ;

    test( 'a single point, or contactPoints' , () =>
    {
        expect( contactRows( { contactPoint : { email : 'a@example.com' } } ) ).toEqual( [ { type : 'email' , label : 'E-mail' , value : 'a@example.com' } ] ) ;
        expect( contactRows( { contactPoints : [ { telephone : '0123' } ] } , { telephone : 'Téléphone' } ) ).toEqual( [ { type : 'phone' , label : 'Téléphone' , value : '0123' } ] ) ;
    } ) ;

    test( 'a placeholder is left out' , () =>
    {
        expect( contactRows( { address : { telephone : '-' , email : 'none' , faxNumber : '  ' } } ) ).toEqual( [] ) ;
        expect( contactRows( null ) ).toEqual( [] ) ;
        expect( contactRows( { contactPoint : [ null , 'x' ] } ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'mapsHref' , () =>
{
    test( 'by the coordinates first' , () =>
    {
        expect( mapsHref( { addressLocality : 'Paris' } , { latitude : 48.8566 , longitude : 2.3522 } ) ).toBe( 'https://maps.google.com/?q=48.8566,2.3522' ) ;
        expect( mapsHref( null , { latitude : '-21.1' , longitude : '55.5' } ) ).toBe( 'https://maps.google.com/?q=-21.1,55.5' ) ;
        expect( mapsHref( null , { latitude : 0 , longitude : 12 } ) ).toBe( 'https://maps.google.com/?q=0,12' ) ;
    } ) ;

    test( 'else by the address' , () =>
    {
        expect( mapsHref( { streetAddress : '12 Rue des Lilas' , postalCode : '75011' , addressLocality : 'Paris' } , { latitude : 0 , longitude : 0 } ) )
            .toBe( 'https://maps.google.com/?q=12%20Rue%20des%20Lilas%2075011%20Paris' ) ;
        expect( mapsHref( { addressLocality : 'Paris' } , { latitude : null , longitude : 2.35 } ) ).toBe( 'https://maps.google.com/?q=Paris' ) ;
        expect( mapsHref( { addressLocality : 'Paris' } , { latitude : '' , longitude : '' } ) ).toBe( 'https://maps.google.com/?q=Paris' ) ;
    } ) ;

    test( 'null without either' , () =>
    {
        expect( mapsHref( null ) ).toBeNull() ;
        expect( mapsHref( { streetAddress : '  ' } , {} ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'hasAdditionalFlag' , () =>
{
    test( 'a property set to true' , () =>
    {
        const thing = { additionalProperty : [ { propertyID : 'main' , value : true } , { propertyID : 'billing' , value : 'true' } , null ] } ;

        expect( hasAdditionalFlag( thing , 'main' ) ).toBe( true ) ;
        expect( hasAdditionalFlag( thing , 'billing' ) ).toBe( false ) ;
        expect( hasAdditionalFlag( thing , 'other' ) ).toBe( false ) ;
        expect( hasAdditionalFlag( {} , 'main' ) ).toBe( false ) ;
        expect( hasAdditionalFlag( null , 'main' ) ).toBe( false ) ;
    } ) ;
} ) ;
