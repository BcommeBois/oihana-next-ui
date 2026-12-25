import { describe , expect , test } from 'bun:test' ;

import { makeCrowd } from '../../../src/demo/maps/places' ;

import clusterPoints from '../../../src/helpers/geo/clusterPoints' ;

const WORLD = [ -180 , -90 , 180 , 90 ] ;

const at = ( latitude , longitude ) => ( { latitude , longitude } ) ;

const total = entries => entries.reduce( ( sum , { count } ) => sum + count , 0 ) ;

// At zoom 0 a pixel is 360 / 512 of a degree on the equator.
const PIXEL = 360 / 512 ;

describe( 'clusterPoints' , () =>
{
    test( 'answers nothing for no point' , () =>
    {
        expect( clusterPoints().read( WORLD , 3 ) ).toEqual( [] ) ;
        expect( clusterPoints( [] ).read( WORLD , 3 ) ).toEqual( [] ) ;
    } ) ;

    test( 'gives a single point back as it came' , () =>
    {
        expect( clusterPoints( [ at( 48.853 , 2.3499 ) ] ).read( WORLD , 3 ) )
            .toEqual( [ { cluster : false , count : 1 , index : 0 , latitude : 48.853 , longitude : 2.3499 } ] ) ;
    } ) ;

    test( 'groups points closer than the radius, and only those' , () =>
    {
        const read = radius => clusterPoints( [ at( 0 , 0 ) , at( 0 , 50 * PIXEL ) ] , { radius } ).read( WORLD , 0 ) ;

        expect( read( 51 ) ).toHaveLength( 1 ) ;
        expect( read( 49 ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'puts a group at the mean position of its points, by their number' , () =>
    {
        // The first two merge at zoom 5, the third joins them later.
        const [ group ] = clusterPoints( [ at( 0 , 0 ) , at( 0 , 0.3 ) , at( 0 , 30 ) ] ).read( WORLD , 0 ) ;

        expect( group.count ).toBe( 3 ) ;
        expect( group.latitude ).toBeCloseTo( 0 , 9 ) ;
        expect( group.longitude ).toBeCloseTo( 10.1 , 9 ) ;
    } ) ;

    test( 'keeps points at the same place together until the closest zoom' , () =>
    {
        const clusters = clusterPoints( [ at( 48 , 2 ) , at( 48 , 2 ) , at( 48 , 2 ) ] , { maxZoom : 12 } ) ;
        const [ group , ...rest ] = clusters.read( WORLD , 12 ) ;

        expect( rest ).toEqual( [] ) ;
        expect( group ).toMatchObject( { cluster : true , count : 3 } ) ;
        expect( group.latitude ).toBeCloseTo( 48 , 9 ) ;
        expect( clusters.expansionZoom( group.id ) ).toBe( 13 ) ;
        expect( clusters.read( WORLD , 13 ).map( ( { index } ) => index ) ).toEqual( [ 0 , 1 , 2 ] ) ;
        expect( clusters.read( WORLD , 22 ) ).toHaveLength( 3 ) ;
    } ) ;

    test( 'leaves alone what is under minPoints' , () =>
    {
        const points = [ at( 48 , 2 ) , at( 48 , 2 ) , at( 10 , 90 ) , at( 10 , 90 ) , at( 10 , 90 ) ] ;

        expect( clusterPoints( points , { minPoints : 3 } ).read( WORLD , 5 ).map( ( { count } ) => count ) ).toEqual( [ 1 , 1 , 3 ] ) ;
    } ) ;

    test( 'reads a frame, edges included' , () =>
    {
        const clusters = clusterPoints( [ at( 0 , 0 ) , at( 0 , 20 ) , at( 40 , 0 ) ] ) ;
        const ranks    = frame => clusters.read( frame , 10 ).map( ( { index } ) => index ) ;

        expect( ranks( [ -5 , -5 , 5 , 5 ] ) ).toEqual( [ 0 ] ) ;
        expect( ranks( [ 0 , 0 , 20 , 40 ] ) ).toEqual( [ 0 , 1 , 2 ] ) ;
        expect( ranks( [ 5 , -5 , 15 , 5 ] ) ).toEqual( [] ) ;
    } ) ;

    test( 'reads a frame that crosses the antimeridian, or lies past it' , () =>
    {
        const clusters = clusterPoints( [ at( 0 , 175 ) , at( 0 , -175 ) , at( 0 , 0 ) ] ) ;
        const ranks    = ( west , east ) => clusters.read( [ west , -10 , east , 10 ] , 10 ).map( ( { index } ) => index ) ;

        expect( ranks( 170 , 190 ) ).toEqual( [ 0 , 1 ] ) ;
        expect( ranks( -190 , -170 ) ).toEqual( [ 0 , 1 ] ) ;
        expect( ranks( 170 , -170 ) ).toEqual( [ 0 , 1 ] ) ;
        expect( ranks( 183 , 190 ) ).toEqual( [ 1 ] ) ;
        expect( ranks( -10 , 10 ) ).toEqual( [ 2 ] ) ;
        expect( ranks( -300 , 300 ) ).toEqual( [ 0 , 1 , 2 ] ) ;
    } ) ;

    test( 'opens a group at the first zoom where it is no longer whole' , () =>
    {
        const clusters = clusterPoints( makeCrowd( 240 ) ) ;

        for ( let zoom = 0 ; zoom <= 16 ; zoom++ )
        {
            for ( const { cluster , id } of clusters.read( WORLD , zoom ) )
            {
                if ( cluster )
                {
                    const opens = clusters.expansionZoom( id ) ;
                    const ids   = at => clusters.read( WORLD , at ).map( entry => entry.id ) ;

                    expect( opens ).toBeGreaterThan( zoom ) ;
                    expect( ids( opens - 1 ) ).toContain( id ) ;
                    expect( ids( opens ) ).not.toContain( id ) ;
                }
            }
        }
    } ) ;

    test( 'loses no point, and never gives an id twice' , () =>
    {
        const clusters = clusterPoints( makeCrowd( 500 ) ) ;

        for ( let zoom = 0 ; zoom <= 17 ; zoom++ )
        {
            const entries = clusters.read( WORLD , zoom ) ;
            const ids     = entries.filter( ( { cluster } ) => cluster ).map( ( { id } ) => id ) ;

            expect( total( entries ) ).toBe( 500 ) ;
            expect( new Set( ids ).size ).toBe( ids.length ) ;
        }
    } ) ;

    test( 'keeps the id of a group whatever the frame, and when far points are added' , () =>
    {
        const crowd = makeCrowd( 60 ) ;
        const ids   = ( points , frame ) => clusterPoints( points ).read( frame , 11 ).filter( ( { cluster } ) => cluster ).map( ( { id } ) => id ) ;
        const whole = ids( crowd , WORLD ) ;

        expect( whole.length ).toBeGreaterThan( 1 ) ;
        expect( ids( [ ...crowd , at( -30 , 150 ) ] , WORLD ) ).toEqual( whole ) ;
        expect( whole ).toEqual( expect.arrayContaining( ids( crowd , [ 2.3 , 48.8 , 2.4 , 48.9 ] ) ) ) ;
    } ) ;

    test( 'holds with extreme settings' , () =>
    {
        const points = [ at( 90 , 0 ) , at( -90 , 0 ) , at( 0 , 180 ) , at( 0 , -180 ) , at( 0 , 0 ) , at( 0 , 0 ) ] ;

        for ( const options of [ { radius : 0 } , { maxZoom : 40 } , { maxZoom : 0 } , { radius : 5000 } ] )
        {
            const clusters = clusterPoints( points , options ) ;

            for ( const zoom of [ -1 , 0 , 3.7 , 40 ] )
            {
                expect( total( clusters.read( WORLD , zoom ) ) ).toBe( 6 ) ;
            }
        }
    } ) ;
} ) ;
