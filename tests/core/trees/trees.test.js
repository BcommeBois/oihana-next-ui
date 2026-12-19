import { describe , expect , test } from 'bun:test' ;

import branchKeys        from '../../../src/core/trees/branchKeys' ;
import countTree         from '../../../src/core/trees/countTree' ;
import filterTree        from '../../../src/core/trees/filterTree' ;
import flatTreeAncestors from '../../../src/core/trees/flatTreeAncestors' ;
import flatTreeBranch    from '../../../src/core/trees/flatTreeBranch' ;
import flatTreeRows      from '../../../src/core/trees/flatTreeRows' ;

const FOLDERS =
[
    { _key : 'b' , name : 'Photos' } ,
    { _key : 'c' , name : 'Summer' , isPartOf : 'b' } ,
    { _key : 'a' , name : 'Logos' } ,
    { _key : 'd' , name : 'Beach'  , isPartOf : 'c' } ,
    { _key : 'e' , name : 'Autumn' , isPartOf : 'b' } ,
] ;

const FIELDS  = { key : '_key' , parent : 'isPartOf' } ;
const BY_NAME = ( x , y ) => x.name.localeCompare( y.name ) ;

const outline = rows => rows.map( ( { item , depth } ) => `${ depth }:${ item.name }` ) ;

describe( 'flatTreeRows' , () =>
{
    test( 'parents before children, each level sorted' , () =>
    {
        expect( outline( flatTreeRows( FOLDERS , { ...FIELDS , compare : BY_NAME } ) ) )
            .toEqual( [ '0:Logos' , '0:Photos' , '1:Autumn' , '1:Summer' , '2:Beach' ] ) ;
    } ) ;

    test( 'the order of the list without compare' , () =>
    {
        expect( outline( flatTreeRows( FOLDERS , FIELDS ) ) )
            .toEqual( [ '0:Photos' , '1:Summer' , '2:Beach' , '1:Autumn' , '0:Logos' ] ) ;
    } ) ;

    test( 'an unknown parent makes a root ; an item without an id is left out' , () =>
    {
        const items = [ { id : 1 , name : 'One' , parent : 99 } , { name : 'No id' } , null , { id : 2 , name : 'Two' , parent : 1 } ] ;

        expect( outline( flatTreeRows( items ) ) ).toEqual( [ '0:One' , '1:Two' ] ) ;
    } ) ;

    test( 'a cycle neither loops nor loses its items' , () =>
    {
        const items = [ { id : 'x' , name : 'X' , parent : 'y' } , { id : 'y' , name : 'Y' , parent : 'x' } , { id : 'z' , name : 'Z' , parent : 'z' } ] ;

        expect( outline( flatTreeRows( items ) ) ).toEqual( [ '0:Z' , '0:X' , '1:Y' ] ) ;
    } ) ;

    test( 'readers instead of field names' , () =>
    {
        const items = [ { meta : { id : 'p' } , name : 'P' } , { meta : { id : 'q' , up : 'p' } , name : 'Q' } ] ;

        expect( outline( flatTreeRows( items , { key : item => item.meta.id , parent : item => item.meta.up } ) ) ).toEqual( [ '0:P' , '1:Q' ] ) ;
    } ) ;

    test( 'nothing from what is not a list' , () =>
    {
        expect( flatTreeRows( null ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'flatTreeAncestors' , () =>
{
    test( 'from the parent to the root' , () =>
    {
        expect( flatTreeAncestors( FOLDERS , 'd' , FIELDS ) ).toEqual( [ 'c' , 'b' ] ) ;
        expect( flatTreeAncestors( FOLDERS , 'b' , FIELDS ) ).toEqual( [] ) ;
        expect( flatTreeAncestors( FOLDERS , 'zz' , FIELDS ) ).toEqual( [] ) ;
        expect( flatTreeAncestors( FOLDERS , null , FIELDS ) ).toEqual( [] ) ;
    } ) ;

    test( 'stops at an unknown parent and on a cycle' , () =>
    {
        expect( flatTreeAncestors( [ { id : 'a' , parent : 'gone' } ] , 'a' ) ).toEqual( [] ) ;
        expect( flatTreeAncestors( [ { id : 'a' , parent : 'b' } , { id : 'b' , parent : 'a' } ] , 'a' ) ).toEqual( [ 'b' ] ) ;
    } ) ;
} ) ;

describe( 'flatTreeBranch' , () =>
{
    test( 'the item and all below it' , () =>
    {
        expect( [ ...flatTreeBranch( FOLDERS , 'b' , FIELDS ) ].sort() ).toEqual( [ 'b' , 'c' , 'd' , 'e' ] ) ;
        expect( [ ...flatTreeBranch( FOLDERS , 'd' , FIELDS ) ] ).toEqual( [ 'd' ] ) ;
        expect( flatTreeBranch( FOLDERS , undefined , FIELDS ).size ).toBe( 0 ) ;
    } ) ;

    test( 'a cycle does not loop' , () =>
    {
        expect( [ ...flatTreeBranch( [ { id : 'a' , parent : 'b' } , { id : 'b' , parent : 'a' } ] , 'a' ) ].sort() ).toEqual( [ 'a' , 'b' ] ) ;
    } ) ;
} ) ;

const TREE =
[
    {
        id       : 'wood' ,
        name     : 'Wood' ,
        children :
        [
            { id : 'oak' , name : 'Oak' } ,
            { id : 'pine' , name : 'Pine' , children : [ { id : 'maritime' , name : 'Maritime pine' } ] } ,
        ] ,
    } ,
    { id : 'metal' , name : 'Metal' , children : [] } ,
] ;

describe( 'filterTree' , () =>
{
    test( 'the nodes that match and the branches that lead to them' , () =>
    {
        expect( filterTree( TREE , node => node.name === 'Maritime pine' ) ).toEqual(
        [
            { ...TREE[ 0 ] , children : [ { ...TREE[ 0 ].children[ 1 ] } ] } ,
        ] ) ;
    } ) ;

    test( 'a node that matches is kept whole' , () =>
    {
        const [ wood ] = filterTree( TREE , node => node.id === 'wood' ) ;

        expect( wood ).toBe( TREE[ 0 ] ) ;
        expect( countTree( [ wood ] ) ).toBe( 4 ) ;
    } ) ;

    test( 'the tree given is not changed' , () =>
    {
        filterTree( TREE , node => node.id === 'oak' ) ;

        expect( TREE[ 0 ].children ).toHaveLength( 2 ) ;
    } ) ;

    test( 'another field of children, and nothing to read' , () =>
    {
        expect( filterTree( [ { n : 1 , kids : [ { n : 2 } ] } ] , node => node.n === 2 , { children : 'kids' } ) ).toEqual( [ { n : 1 , kids : [ { n : 2 } ] } ] ) ;
        expect( filterTree( TREE , null ) ).toEqual( [] ) ;
        expect( filterTree( null , () => true ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'countTree' , () =>
{
    test( 'every node at every depth' , () =>
    {
        expect( countTree( TREE ) ).toBe( 5 ) ;
        expect( countTree( [ { kids : [ {} ] } ] , { children : 'kids' } ) ).toBe( 2 ) ;
        expect( countTree( null ) ).toBe( 0 ) ;
    } ) ;
} ) ;

describe( 'branchKeys' , () =>
{
    test( 'the ids of the nodes with children' , () =>
    {
        expect( [ ...branchKeys( TREE ) ].sort() ).toEqual( [ 'pine' , 'wood' ] ) ;
        expect( [ ...branchKeys( [ { _key : 'a' , children : [ { _key : 'b' } ] } ] , { key : '_key' } ) ] ).toEqual( [ 'a' ] ) ;
        expect( branchKeys( null ).size ).toBe( 0 ) ;
    } ) ;
} ) ;
