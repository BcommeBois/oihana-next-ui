import { expect , test } from 'bun:test' ;

import mapPool from '../../../src/helpers/promises/mapPool' ;

test( 'mapPool : in order, a few at a time, a failure stops nothing' , async () =>
{
    let running = 0 ;
    let most    = 0 ;

    const results = await mapPool( [ 5 , 1 , 3 , 2 ] , async value =>
    {
        most = Math.max( most , ++running ) ;
        await Bun.sleep( value ) ;
        running -= 1 ;

        if ( value === 3 )
        {
            throw new Error( 'three' ) ;
        }

        return value * 2 ;
    } , 2 ) ;

    expect( most ).toBe( 2 ) ;
    expect( results.map( ( { value } ) => value ) ).toEqual( [ 10 , 2 , undefined , 4 ] ) ;
    expect( results[ 2 ].status ).toBe( 'rejected' ) ;
    expect( await mapPool( [] , () => null ) ).toEqual( [] ) ;
} ) ;
