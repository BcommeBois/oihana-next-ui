import { describe , expect , test } from 'bun:test' ;

import 'dayjs/locale/fr' ;

import groupByLetter from '../../../src/helpers/lists/groupByLetter' ;
import groupByMonth  from '../../../src/helpers/lists/groupByMonth' ;

const of = ( ...labels ) => labels.map( label => ( { label } ) ) ;

describe( 'entries under their first letter' , () =>
{
    test( 'keep their order, without accents nor capitals' , () =>
    {
        const groups = groupByLetter( of( 'Écran' , 'école' , 'Œuf' , 'lampe' , ' Est' ) , { full : false } ) ;

        expect( groups.map( ( { entries , id , label } ) => [ id , label , entries.map( entry => entry.label ) ] ) ).toEqual
        ( [
            [ 'letter-E' , 'E' , [ 'Écran' , 'école' , ' Est' ] ] ,
            [ 'letter-L' , 'L' , [ 'lampe' ] ] ,
            [ 'letter-O' , 'O' , [ 'Œuf' ] ] ,
        ] ) ;
    } ) ;

    test( 'have the whole alphabet, and « # » only when it holds something' , () =>
    {
        const groups = groupByLetter( of( 'Zoé' ) ) ;

        expect( groups ).toHaveLength( 26 ) ;
        expect( groups.filter( ( { disabled } ) => !disabled ).map( ( { label } ) => label ) ).toEqual( [ 'Z' ] ) ;
        expect( groupByLetter() ).toHaveLength( 26 ) ;
    } ) ;

    test( 'put the rest at the end, after the letters of another alphabet' , () =>
    {
        const groups = groupByLetter( of( '3D' , '' , undefined , 'Жук' , 'Анна' , 'Ana' ) , { full : false , otherHint : 'Others' , prefix : 'x' } ) ;

        expect( groups.map( ( { entries , hint , id } ) => [ id , hint , entries.length ] ) ).toEqual
        ( [ [ 'x-A' , undefined , 1 ] , [ 'x-А' , undefined , 1 ] , [ 'x-Ж' , undefined , 1 ] , [ 'x-other' , 'Others' , 3 ] ] ) ;
    } ) ;

    test( 'take a letter written in one character with another, or wide' , () =>
    {
        expect( groupByLetter( of( 'ﬁlm' , 'Ａda' ) , { full : false } ).map( ( { label } ) => label ) ).toEqual( [ 'A' , 'F' ] ) ;
    } ) ;

    test( 'put two other alphabets in the same order everywhere' , () =>
    {
        expect( groupByLetter( of( 'Жук' , 'Ωμέγα' , 'Анна' , 'Άλφα' ) , { full : false } ).map( ( { label } ) => label ) ).toEqual( [ 'Α' , 'Ω' , 'А' , 'Ж' ] ) ;
    } ) ;

    test( 'keep a Georgian letter as a name starts with it' , () =>
    {
        expect( groupByLetter( of( 'ანა' , 'éa' ) , { full : false } ).map( ( { label } ) => label ) ).toEqual( [ 'E' , 'ა' ] ) ;
    } ) ;

    test( 'read any text' , () =>
    {
        expect( groupByLetter( [ { name : 'Bob' } ] , { full : false , read : ( { name } ) => name } )[ 0 ].label ).toBe( 'B' ) ;
    } ) ;
} ) ;

describe( 'entries under their month' , () =>
{
    const days = [ '2026-03-31T23:30:00Z' , '2026-03-04' , 'nothing' , null , '2025-03-01' ].map( date => ( { date } ) ) ;

    test( 'come in their order, in a language and a time zone' , () =>
    {
        const groups = groupByMonth( days , { lang : 'fr' , timeZone : 'Europe/Paris' } ) ;

        expect( groups.map( ( { entries , hint , id , label } ) => [ id , label , hint , entries.length ] ) ).toEqual
        ( [
            [ 'month-2026-04' , 'avr.' , 'avril 2026' , 1 ] ,
            [ 'month-2026-03' , 'mars' , 'mars 2026'  , 1 ] ,
            [ 'month-2025-03' , 'mars' , 'mars 2025'  , 1 ] ,
        ] ) ;
    } ) ;

    test( 'take a month without a day, on any server' , () =>
    {
        const months = zone => groupByMonth( [ { date : '2026-03' } , { date : '2026' } ] , { timeZone : zone } ).map( ( { id } ) => id ) ;

        for ( const zone of [ 'America/New_York' , 'Asia/Tokyo' , 'Europe/Paris' ] )
        {
            expect( months( zone ) ).toEqual( [ 'month-2026-03' , 'month-2026-01' ] ) ;
        }
    } ) ;

    test( 'are written with another pattern' , () =>
    {
        expect( groupByMonth( days , { lang : 'en' , pattern : 'MMM YY' , timeZone : 'UTC' } )[ 0 ] ).toMatchObject( { id : 'month-2026-03' , label : 'Mar 26' } ) ;
        expect( groupByMonth() ).toEqual( [] ) ;
    } ) ;
} ) ;
