import { describe , expect , test } from 'bun:test' ;

import moveInTree from '../../../src/helpers/trees/moveInTree' ;
import treePlace  from '../../../src/helpers/trees/treePlace' ;

import { flattenTree , getProjection , removeChildrenOf } from '../../../src/helpers/treeUtils' ;

const file = id => ( { id , type : 'file' } ) ;

const TREE =
[
    { id : 'src' , children : [ { id : 'components' , children : [ file( 'Button' ) , file( 'Input' ) ] } , { id : 'hooks' , children : [ file( 'useValue' ) ] } , file( 'index' ) ] } ,
    { id : 'public' , children : [ file( 'logo' ) ] } ,
    file( 'readme' ) ,
] ;

const FLAT = flattenTree( TREE ) ;

/** Presses `keys` on the row `id`, and tells where it stands : `over` the row, at `depth`, with what `getProjection` says. */
const press = ( id , keys , options ) =>
{
    const rows  = removeChildrenOf( FLAT , [ id ] ) ;
    const own   = rows.find( entry => entry.id === id ).depth ;
    let place   = { overId : id , depth : own } ;
    const moved = keys.split( ' ' ).filter( Boolean ).map( key =>
    {
        const next = moveInTree( rows , id , place , `Arrow${ key }` , options ) ;
        place = next ?? place ;
        return next !== null ;
    }) ;
    const target = getProjection( rows , id , place.overId , place.depth - own , 1 , options ) ;
    const { parent , previous , level } = treePlace( rows , id , place.overId , target ) ;

    return { allowed : target.allowed , level , moved , parent : parent?.id ?? null , previous : previous?.id ?? null } ;
} ;

describe( 'moveInTree' , () =>
{
    test( 'does not move until a key is pressed' , () =>
        expect( press( 'hooks' , '' ) ).toEqual( { allowed : true , level : 2 , moved : [] , parent : 'src' , previous : 'components' } ) ) ;

    test( 'goes one level deeper on Right, and back on Left, on the spot' , () =>
    {
        expect( press( 'hooks' , 'Right' ) ).toMatchObject( { level : 3 , parent : 'components' , previous : 'Input' } ) ;
        expect( press( 'hooks' , 'Right Left' ) ).toMatchObject( { level : 2 , parent : 'src' , previous : 'components' } ) ;
        expect( press( 'Input' , 'Left' ) ).toMatchObject( { level : 2 , parent : 'src' , previous : 'components' } ) ;
    }) ;

    test( 'stops where the rows around leave no other level' , () =>
    {
        expect( press( 'Input' , 'Left Left' ).moved ).toEqual( [ true , false ] ) ;
        expect( press( 'Button' , 'Left' ).moved ).toEqual( [ false ] ) ;
        expect( press( 'src' , 'Right' ).moved ).toEqual( [ false ] ) ;
    }) ;

    test( 'goes one row up or down, and stops at both ends' , () =>
    {
        expect( press( 'hooks' , 'Down' ) ).toMatchObject( { level : 2 , parent : 'src' , previous : 'index' } ) ;
        expect( press( 'hooks' , 'Up' ) ).toMatchObject( { level : 3 , parent : 'components' , previous : 'Button' } ) ;
        expect( press( 'readme' , 'Down' ).moved ).toEqual( [ false ] ) ;
        expect( press( 'src' , 'Up' ).moved ).toEqual( [ false ] ) ;
    }) ;

    test( 'comes back to its own level after a deeper folder' , () =>
    {
        expect( press( 'index' , 'Up Up Up' ) ).toMatchObject( { level : 3 , parent : 'components' , previous : 'Button' } ) ;
        expect( press( 'index' , 'Up Up Up Up Up' ) ).toMatchObject( { level : 2 , parent : 'src' , previous : null } ) ;
    }) ;

    test( 'keeps to maxDepth' , () =>
        expect( press( 'hooks' , 'Right' , { maxDepth : 1 } ).moved ).toEqual( [ false ] ) ) ;

    test( 'steps over the levels canNest refuses' , () =>
    {
        const canNest = ( _item , parent ) => parent === null || parent.type !== 'file' ;

        expect( press( 'hooks' , 'Right Right' , { canNest } ).moved ).toEqual( [ true , false ] ) ;

        // Neither in « components » nor in « src » : from level 3 straight to the top.
        const notSrc = ( _item , parent ) => parent?.id !== 'src' && parent?.id !== 'public' ;

        expect( press( 'logo' , 'Left' , { canNest : notSrc } ) ).toMatchObject( { level : 1 , parent : null , previous : 'public' } ) ;
    }) ;

    test( 'tells a refused place, and leaves it' , () =>
    {
        const canNest = ( _item , parent ) => parent !== null && parent.type !== 'file' ;

        expect( press( 'hooks' , 'Up Up Up Up' , { canNest } ).allowed ).toBe( false ) ;
        expect( press( 'hooks' , 'Up Up Up Up Down' , { canNest } ) ).toMatchObject( { allowed : true , parent : 'src' , previous : null } ) ;
    }) ;

    test( 'counts the rows of a folded folder' , () =>
    {
        const rows   = removeChildrenOf( FLAT , [ 'components' , 'hooks' ] ) ;
        const target = getProjection( rows , 'hooks' , 'hooks' , 1 , 1 ) ;

        expect( target.parentId ).toBe( 'components' ) ;
        expect( treePlace( FLAT , 'hooks' , 'hooks' , target ).previous.id ).toBe( 'Input' ) ;
    }) ;

    test( 'answers nothing for a row that is gone' , () =>
    {
        expect( moveInTree( FLAT , 'gone' , { overId : 'src' , depth : 0 } , 'ArrowDown' ) ).toBeNull() ;
        expect( moveInTree( FLAT , 'src' , { overId : 'gone' , depth : 0 } , 'ArrowDown' ) ).toBeNull() ;
        expect( treePlace( FLAT , 'gone' , 'src' , { depth : 0 , parentId : null } ) ).toBeNull() ;
    }) ;
}) ;
