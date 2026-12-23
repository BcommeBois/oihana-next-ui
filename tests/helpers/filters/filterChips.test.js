import { describe , expect , test } from 'bun:test' ;

import getFilterChips       from '../../../src/helpers/filters/getFilterChips' ;
import normalizeFilterValue from '../../../src/helpers/filters/normalizeFilterValue' ;

import { CHOICE , CHOICES , CUSTOM , MENU , PERIOD , RANGE , REMOTE , TOGGLE } from '../../../src/helpers/filters/filterTypes' ;

const OPTIONS = [ { id : 'a' , name : 'Red' , color : '#f00' , count : 3 } , { id : 'b' , name : 'Blue' } ] ;

const labels = ( filter , texts ) => getFilterChips( filter , texts ).map( chip => chip.label ) ;
const nexts  = filter => getFilterChips( filter ).map( chip => chip.next ) ;

describe( 'getFilterChips' , () =>
{
    test( 'none for a criterion that is not applied' , () =>
    {
        expect( getFilterChips( { type : CHOICES , value : [] } ) ).toEqual( [] ) ;
        expect( getFilterChips( { type : MENU , value : 'recent' , defaultValue : 'recent' } ) ).toEqual( [] ) ;
    } ) ;

    test( 'one by choice, each removing itself alone' , () =>
    {
        const filter = { type : CHOICES , options : OPTIONS , value : [ 'a' , 'b' ] } ;

        expect( labels( filter ) ).toEqual( [ 'Red' , 'Blue' ] ) ;
        expect( nexts( filter ) ).toEqual( [ [ 'b' ] , [ 'a' ] ] ) ;
        expect( getFilterChips( filter )[ 0 ] ).toMatchObject( { color : '#f00' , count : 3 } ) ;
    } ) ;

    test( 'an option that is not there keeps a chip, named by its id' , () =>
    {
        expect( labels( { type : CHOICE , value : 'x-17' } ) ).toEqual( [ 'x-17' ] ) ;
        expect( labels( { type : CHOICES , options : OPTIONS , value : [ 'a' , 'gone' ] } , { unknown : 'Colour {0}' } ) ).toEqual( [ 'Red' , 'Colour gone' ] ) ;
        expect( labels( { type : REMOTE , value : { id : '42' } } , { unknown : 'Member {0}' } ) ).toEqual( [ 'Member 42' ] ) ;
    } ) ;

    test( 'finds a name in the extra options and in the buckets' , () =>
    {
        expect( labels( { type : CHOICES , value : [ 'none' ] , panelProps : { extraOptions : [ { id : 'none' , name : 'No label' } ] } } ) ).toEqual( [ 'No label' ] ) ;
        expect( labels( { type : REMOTE , value : '42' , panelProps : { buckets : [ { value : 42 , label : 'Ada' , count : 9 } ] } } ) ).toEqual( [ 'Ada' ] ) ;
        expect( labels( { type : REMOTE , value : { id : '42' , label : 'Grace' } } ) ).toEqual( [ 'Grace' ] ) ;
    } ) ;

    test( 'an emptied list over a default one still says so' , () =>
    {
        expect( labels( { type : CHOICES , label : 'Colour' , value : [] , defaultValue : [ 'a' ] } ) ).toEqual( [ 'Colour' ] ) ;
    } ) ;

    test( 'one by bounded field, named when there are several' , () =>
    {
        const width  = { id : 'width'  , label : 'Width'  , unit : 'px' } ;
        const height = { id : 'height' , label : 'Height' , unit : 'px' } ;
        const value  = { width : { min : 800 , max : null } , height : { min : null , max : 600 } } ;

        expect( labels( { type : RANGE , fields : [ width , height ] , value } ) ).toEqual( [ 'Width ≥ 800\u00a0px' , 'Height ≤ 600\u00a0px' ] ) ;
        expect( nexts( { type : RANGE , fields : [ width , height ] , value } )[ 0 ] ).toEqual( { height : { min : null , max : 600 } } ) ;
        expect( labels( { type : RANGE , fields : [ { id : 'price' , formatValue : bound => `$${ bound }` } ] , value : { price : { min : 5 , max : 9 } } } ) ).toEqual( [ '$5 – $9' ] ) ;
        expect( labels( { type : RANGE , fields : [ width ] , value : { depth : { min : 1 , max : null } } } ) ).toEqual( [ '≥ 1' ] ) ;
    } ) ;

    test( 'a period, a toggle, and a criterion that writes its own' , () =>
    {
        expect( labels( { type : PERIOD , value : { from : '2026-12-01' , to : null } } ) ).toEqual( [ 'Since 2026-12-01' ] ) ;
        expect( labels( { type : TOGGLE , label : 'Favourites' , value : true } ) ).toEqual( [ 'Favourites' ] ) ;
        expect( labels( { type : CUSTOM , value : 4 , chips : value => [ { id : 'rating' , label : `${ value } stars` } ] } ) ).toEqual( [ '4 stars' ] ) ;
        expect( labels( { type : TOGGLE , value : true , chips : () => [] } ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'normalizeFilterValue' , () =>
{
    test( 'one way to say « cleared »' , () =>
    {
        for ( const value of [ undefined , null , '' , [] , {} , false , { from : null , to : null } ] )
        {
            expect( normalizeFilterValue( {} , value ) ).toBeNull() ;
        }

        expect( normalizeFilterValue( { defaultValue : 'recent' } , 'recent' ) ).toBeNull() ;
    } ) ;

    test( 'an empty value that differs from the default is kept' , () =>
    {
        expect( normalizeFilterValue( { defaultValue : true } , false ) ).toBe( false ) ;
        expect( normalizeFilterValue( { defaultValue : [ 'a' ] } , [] ) ).toEqual( [] ) ;
    } ) ;
} ) ;
