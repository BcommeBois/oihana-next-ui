import { describe , expect , test } from 'bun:test' ;

import clearRecent     from '../../../src/core/recent/clearRecent' ;
import isRecentEntry   from '../../../src/core/recent/isRecentEntry' ;
import pushRecent      from '../../../src/core/recent/pushRecent' ;
import readRecentStore from '../../../src/core/recent/readRecentStore' ;
import recentOf        from '../../../src/core/recent/recentOf' ;
import removeRecent    from '../../../src/core/recent/removeRecent' ;

const EMPTY = { owner : 'u1' , scopes : {} } ;

const city = ( key , id ) => ( { key , name : key.toUpperCase() , ...( id === undefined ? {} : { id } ) } ) ;

const keys = ( store , options ) => recentOf( store , options ).map( item => item.key ) ;

describe( 'isRecentEntry' , () =>
{
    test( 'wants a key and a name' , () =>
    {
        expect( isRecentEntry( city( 'lyon' ) ) ).toBe( true ) ;
        expect( isRecentEntry( { key : 'lyon' } ) ).toBe( false ) ;
        expect( isRecentEntry( { key : '' , name : 'Lyon' } ) ).toBe( false ) ;
        expect( isRecentEntry( { key : 1 , name : 'Lyon' } ) ).toBe( false ) ;
        expect( isRecentEntry( null ) ).toBe( false ) ;
    } ) ;
} ) ;

describe( 'readRecentStore' , () =>
{
    test( 'keeps the store of the same owner' , () =>
    {
        const store = { owner : 'u1' , scopes : { default : { at : 1 , items : [ city( 'lyon' ) ] } } } ;

        expect( readRecentStore( store , 'u1' ) ).toBe( store ) ;
    } ) ;

    test( 'reads anything else as an empty store of the reader' , () =>
    {
        expect( readRecentStore( { owner : 'u1' , scopes : {} } , 'u2' ) ).toEqual( { owner : 'u2' , scopes : {} } ) ;
        expect( readRecentStore( null , 'u1' ) ).toEqual( EMPTY ) ;
        expect( readRecentStore( { owner : 'u1' , scopes : null } , 'u1' ) ).toEqual( EMPTY ) ;
        expect( readRecentStore( { owner : 'u1' , scopes : [] } , 'u1' ) ).toEqual( EMPTY ) ;
        expect( readRecentStore( { owner : 'u1' , customers : [] } , 'u1' ) ).toEqual( EMPTY ) ;
    } ) ;
} ) ;

describe( 'pushRecent' , () =>
{
    test( 'puts the newest first, without duplicates' , () =>
    {
        let store = EMPTY ;

        store = pushRecent( store , city( 'lyon' ) ) ;
        store = pushRecent( store , city( 'nice' ) ) ;
        store = pushRecent( store , city( 'lyon' ) ) ;

        expect( keys( store ) ).toEqual( [ 'lyon' , 'nice' ] ) ;
    } ) ;

    test( 'keeps no more than max' , () =>
    {
        let store = EMPTY ;

        for ( const key of [ 'a' , 'b' , 'c' , 'd' , 'e' ] )
        {
            store = pushRecent( store , city( key ) , { max : 3 } ) ;
        }

        expect( keys( store , { max : 3 } ) ).toEqual( [ 'e' , 'd' , 'c' ] ) ;
        expect( store.scopes.default.items ).toHaveLength( 3 ) ;
    } ) ;

    test( 'keeps the id as a string, and leaves it out when there is none' , () =>
    {
        const store = pushRecent( pushRecent( EMPTY , city( 'lyon' , 69 ) ) , city( 'nice' ) ) ;

        expect( recentOf( store ) ).toEqual( [ { key : 'nice' , name : 'NICE' } , { key : 'lyon' , name : 'LYON' , id : '69' } ] ) ;
    } ) ;

    test( 'keeps only the scopes written last' , () =>
    {
        let store = EMPTY ;

        store = pushRecent( store , city( 'lyon' ) , { scope : 'a' , maxScopes : 2 , now : 1 } ) ;
        store = pushRecent( store , city( 'nice' ) , { scope : 'b' , maxScopes : 2 , now : 2 } ) ;
        store = pushRecent( store , city( 'metz' ) , { scope : 'c' , maxScopes : 2 , now : 3 } ) ;

        expect( Object.keys( store.scopes ).sort() ).toEqual( [ 'b' , 'c' ] ) ;

        store = pushRecent( store , city( 'brest' ) , { scope : 'b' , maxScopes : 2 , now : 4 } ) ;
        store = pushRecent( store , city( 'caen' ) , { scope : 'd' , maxScopes : 2 , now : 5 } ) ;

        expect( Object.keys( store.scopes ).sort() ).toEqual( [ 'b' , 'd' ] ) ;
        expect( keys( store , { scope : 'b' } ) ).toEqual( [ 'brest' , 'nice' ] ) ;
    } ) ;

    test( 'gives the store back untouched for an unusable entry or scope' , () =>
    {
        expect( pushRecent( EMPTY , { key : 'lyon' } ) ).toBe( EMPTY ) ;
        expect( pushRecent( EMPTY , null ) ).toBe( EMPTY ) ;
        expect( pushRecent( EMPTY , city( 'lyon' ) , { scope : '' } ) ).toBe( EMPTY ) ;
    } ) ;

    test( 'never changes the store given' , () =>
    {
        const store = pushRecent( EMPTY , city( 'lyon' ) ) ;
        const copy  = structuredClone( store ) ;

        pushRecent( store , city( 'nice' ) ) ;

        expect( store ).toEqual( copy ) ;
        expect( EMPTY ).toEqual( { owner : 'u1' , scopes : {} } ) ;
    } ) ;
} ) ;

describe( 'recentOf' , () =>
{
    test( 'skips what is not an entry, and an unknown scope reads as empty' , () =>
    {
        const store = { owner : 'u1' , scopes : { default : { at : 1 , items : [ city( 'lyon' ) , { key : 'x' } , null , city( 'nice' ) ] } } } ;

        expect( keys( store ) ).toEqual( [ 'lyon' , 'nice' ] ) ;
        expect( recentOf( store , { scope : 'other' } ) ).toEqual( [] ) ;
        expect( recentOf( null ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'removeRecent and clearRecent' , () =>
{
    test( 'remove one entry, and drop the scope left empty' , () =>
    {
        let store = pushRecent( pushRecent( EMPTY , city( 'lyon' ) ) , city( 'nice' ) ) ;

        store = removeRecent( store , 'nice' ) ;
        expect( keys( store ) ).toEqual( [ 'lyon' ] ) ;

        store = removeRecent( store , 'lyon' ) ;
        expect( store.scopes ).toEqual( {} ) ;
    } ) ;

    test( 'removing from an unknown scope gives the store back' , () =>
    {
        expect( removeRecent( EMPTY , 'lyon' , { scope : 'other' } ) ).toBe( EMPTY ) ;
    } ) ;

    test( 'clear forgets one scope only' , () =>
    {
        let store = EMPTY ;

        store = pushRecent( store , city( 'lyon' ) , { scope : 'a' , maxScopes : 2 } ) ;
        store = pushRecent( store , city( 'nice' ) , { scope : 'b' , maxScopes : 2 } ) ;

        expect( Object.keys( clearRecent( store , { scope : 'a' } ).scopes ) ).toEqual( [ 'b' ] ) ;
        expect( clearRecent( EMPTY ) ).toEqual( EMPTY ) ;
    } ) ;
} ) ;
