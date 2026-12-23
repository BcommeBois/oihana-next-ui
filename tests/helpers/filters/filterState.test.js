import { describe , expect , test } from 'bun:test' ;

import countActiveFilters from '../../../src/helpers/filters/countActiveFilters' ;
import countFilterChoices from '../../../src/helpers/filters/countFilterChoices' ;
import isFilterActive     from '../../../src/helpers/filters/isFilterActive' ;

import { CHOICES , MENU , PERIOD , RANGE , REMOTE , TOGGLE } from '../../../src/helpers/filters/filterTypes' ;

describe( 'isFilterActive' , () =>
{
    test( 'an empty value filters nothing, whatever its shape' , () =>
    {
        for ( const value of [ undefined , null , '' , false , [] , {} , { from : null , to : null } , { price : null } , { price : { min : null , max : null } } ] )
        {
            expect( isFilterActive( { value } ) ).toBe( false ) ;
        }

        expect( isFilterActive() ).toBe( false ) ;
    } ) ;

    test( 'one filled part is enough, and 0 is a bound' , () =>
    {
        for ( const value of [ 'a' , 0 , true , [ 'a' ] , { from : '2026-12-01' , to : null } , { price : { min : 0 , max : null } } ] )
        {
            expect( isFilterActive( { value } ) ).toBe( true ) ;
        }
    } ) ;

    test( 'the default value is not a choice, an absent one is the default' , () =>
    {
        const sort = value => isFilterActive( { type : MENU , value , defaultValue : 'recent' } ) ;

        expect( sort( 'recent' ) ).toBe( false ) ;
        expect( sort( null ) ).toBe( false ) ;
        expect( sort( 'oldest' ) ).toBe( true ) ;
    } ) ;

    test( 'a toggle on by default is a choice once off' , () =>
    {
        expect( isFilterActive( { type : TOGGLE , value : false , defaultValue : true } ) ).toBe( true ) ;
        expect( isFilterActive( { type : TOGGLE , value : true , defaultValue : true } ) ).toBe( false ) ;
    } ) ;

    test( 'the order of a list, or a missing part, is no difference' , () =>
    {
        expect( isFilterActive( { value : [ 'b' , 'a' ] , defaultValue : [ 'a' , 'b' ] } ) ).toBe( false ) ;
        expect( isFilterActive( { value : { from : '2026-01-01' } , defaultValue : { from : '2026-01-01' , to : null } } ) ).toBe( false ) ;
        expect( isFilterActive( { value : { from : '2026-01-01' , to : '2026-02-01' } , defaultValue : { from : '2026-01-01' } } ) ).toBe( true ) ;
    } ) ;

    test( 'a searched record is read by its id' , () =>
    {
        expect( isFilterActive( { type : REMOTE , value : { id : '' , label : 'Loading' } } ) ).toBe( false ) ;
        expect( isFilterActive( { type : REMOTE , value : { id : '42' } } ) ).toBe( true ) ;
        expect( isFilterActive( { type : REMOTE , value : '42' } ) ).toBe( true ) ;
        expect( isFilterActive( { type : REMOTE , value : null } ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'countFilterChoices' , () =>
{
    test( 'one by option, one by bounded field, one for the rest' , () =>
    {
        expect( countFilterChoices( { type : CHOICES , value : [ 'a' , 'b' ] } ) ).toBe( 2 ) ;
        expect( countFilterChoices( { type : RANGE , value : { width : { min : 1 , max : null } , height : { min : null , max : null } , size : { min : null , max : 5 } } } ) ).toBe( 2 ) ;
        expect( countFilterChoices( { type : PERIOD , value : { from : '2026-01-01' , to : '2026-02-01' } } ) ).toBe( 1 ) ;
        expect( countFilterChoices( { type : CHOICES , value : [] } ) ).toBe( 0 ) ;
    } ) ;

    test( 'an applied criterion never counts for nothing' , () =>
    {
        expect( countFilterChoices( { type : CHOICES , value : [] , defaultValue : [ 'a' ] } ) ).toBe( 1 ) ;
    } ) ;
} ) ;

describe( 'countActiveFilters' , () =>
{
    test( 'adds the choices and leaves the sort out' , () =>
    {
        expect( countActiveFilters(
        [
            { type : CHOICES , value : [ 'a' , 'b' ] } ,
            { type : TOGGLE  , value : true } ,
            { type : PERIOD  , value : { from : null , to : null } } ,
            { type : MENU    , value : 'oldest' , defaultValue : 'recent' , counted : false } ,
            null ,
        ] ) ).toBe( 3 ) ;

        expect( countActiveFilters() ).toBe( 0 ) ;
    } ) ;
} ) ;
