import { describe , expect , test } from 'bun:test' ;

import useMapCluster from '../../src/hooks/useMapCluster' ;

import { runHook } from '../support/hook' ;

const ITEMS =
[
    { id : 'a' , latitude : 48.850 , longitude : 2.350 } ,
    { id : 'x' , name : 'Nowhere' } ,
    { id : 'b' , latitude : 48.851 , longitude : 2.351 } ,
    { id : 'c' , latitude : 43.300 , longitude : 5.370 } ,
] ;

const makeMap = () =>
{
    const moves     = [] ;
    const listeners = new Set() ;

    let zoom = 6 ;

    return {
        easeTo    : move => moves.push( move ) ,
        getBounds : () => ( { getEast : () => 10 , getNorth : () => 52 , getSouth : () => 41 , getWest : () => -5 } ) ,
        getZoom   : () => zoom ,
        moveTo    : next => { zoom = next ; for ( const listener of listeners ) { listener() ; } } ,
        moves ,
        off       : ( _type , listener ) => listeners.delete( listener ) ,
        on        : ( _type , listener ) => listeners.add( listener ) ,
    } ;
} ;

describe( 'useMapCluster' , () =>
{
    test( 'gives every placeable item, in order, when it does not group' , () =>
    {
        const hook = runHook( () => useMapCluster( { items : ITEMS } ) ) ;

        expect( hook.current.entries.map( ( { id } ) => id ) ).toEqual( [ 'a' , 'b' , 'c' ] ) ;
        hook.unmount() ;
    } ) ;

    test( 'gives groups and single places, and follows the zoom' , () =>
    {
        const map  = makeMap() ;
        const hook = runHook( () => useMapCluster( { enabled : true , items : ITEMS , map } ) ) ;

        const [ group , single ] = hook.current.entries ;

        expect( hook.current.entries ).toHaveLength( 2 ) ;
        expect( group ).toMatchObject( { cluster : true , count : 2 , id : `cluster-${ group.clusterId }` } ) ;
        expect( single ).toMatchObject( { cluster : false , count : 1 , id : 'c' , latitude : 43.3 , longitude : 5.37 } ) ;
        expect( single.item ).toBe( ITEMS[ 3 ] ) ;

        map.moveTo( 17 ) ;

        expect( hook.current.entries.map( ( { id } ) => id ) ).toEqual( [ 'a' , 'b' , 'c' ] ) ;
        hook.unmount() ;
    } ) ;

    test( 'opens a group where it comes apart, and leaves a single place alone' , () =>
    {
        const map  = makeMap() ;
        const hook = runHook( () => useMapCluster( { enabled : true , items : ITEMS , map } ) ) ;

        const [ group , single ] = hook.current.entries ;

        hook.current.expand( single ) ;
        expect( map.moves ).toEqual( [] ) ;

        hook.current.expand( group ) ;
        expect( map.moves ).toHaveLength( 1 ) ;
        expect( map.moves[ 0 ].center ).toEqual( [ group.longitude , group.latitude ] ) ;

        map.moveTo( map.moves[ 0 ].zoom ) ;
        expect( hook.current.entries ).toHaveLength( 3 ) ;
        hook.unmount() ;
    } ) ;

    test( 'groups once, with options written inline' , () =>
    {
        const map  = makeMap() ;
        const hook = runHook( () => useMapCluster( { enabled : true , items : ITEMS , map , options : { minPoints : 3 } } ) ) ;

        const { entries , expand } = hook.current ;

        expect( entries ).toHaveLength( 3 ) ;

        map.moveTo( 7 ) ;

        // `expand` is remade with the groups only.
        expect( hook.current.entries ).not.toBe( entries ) ;
        expect( hook.current.expand ).toBe( expand ) ;
        hook.unmount() ;
    } ) ;
} ) ;
