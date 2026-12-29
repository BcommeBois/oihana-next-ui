import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import applyChoices from '../../../src/contexts/navigation/helpers/applyChoices' ;
import readTrail    from '../../../src/contexts/navigation/helpers/readTrail' ;

import { COLLAPSE , LINK } from '../../../src/contexts/navigation/types' ;

const ITEMS =
[
    { id : 'home' , type : LINK } ,
    { id : 'about' , type : COLLAPSE , items : [ { id : 'team' , type : LINK } ] } ,
    { id : 'products' , type : COLLAPSE , items : [ { id : 'phones' , type : COLLAPSE , items : [ { id : 'all' , type : LINK } ] } ] } ,
] ;

const kept = Object.getOwnPropertyDescriptor( globalThis , 'window' ) ;

describe( 'the level kept by a paged menu' , () =>
{
    beforeEach( () =>
    {
        const values = new Map() ;

        const localStorage = { getItem : key => values.get( key ) ?? null , setItem : ( key , value ) => values.set( key , value ) } ;

        Object.defineProperty( globalThis , 'window' , { configurable : true , value : { localStorage } } ) ;
    } ) ;

    afterEach( () =>
    {
        delete globalThis.window ;
        if ( kept ) { Object.defineProperty( globalThis , 'window' , kept ) ; }
    } ) ;

    test( 'comes back, group after group' , () =>
    {
        const first = applyChoices( {} , { products : true } , 'menu' ) ;
        applyChoices( first , { phones : true } , 'menu' ) ;

        expect( readTrail( ITEMS , 'menu' ) ).toEqual( { phones : true , products : true } ) ;
        expect( readTrail( ITEMS , 'other' ) ).toEqual( {} ) ;
        expect( readTrail( ITEMS ) ).toEqual( {} ) ;
    } ) ;

    test( 'stops at a group left closed, or gone from the menu' , () =>
    {
        applyChoices( {} , { phones : true , products : false } , 'menu' ) ;
        expect( readTrail( ITEMS , 'menu' ) ).toEqual( {} ) ;

        applyChoices( {} , { phones : true , products : true } , 'menu' ) ;
        expect( readTrail( ITEMS.slice( 0 , 2 ) , 'menu' ) ).toEqual( {} ) ;
        expect( readTrail( [ ...ITEMS.slice( 0 , 2 ) , { ...ITEMS[ 2 ] , items : [] } ] , 'menu' ) ).toEqual( { products : true } ) ;
    } ) ;

    test( 'has one open group at each level' , () =>
    {
        applyChoices( {} , { about : true , products : true } , 'menu' ) ;
        expect( readTrail( ITEMS , 'menu' ) ).toEqual( { about : true } ) ;
    } ) ;
} ) ;
