import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import MapView   from '../../../src/components/maps/Map' ;
import { MapGL } from '../../../src/components/maps/engine' ;

import { findElement , runHook } from '../../support/hook' ;

describe( 'the source credit of a map' , () =>
{
    const engine = attribution => findElement( runHook( () => MapView( { attribution , latitude : 48 , longitude : 2 , mapStyle : '/one.json' } ) ).current , node => node.type === MapGL ).props ;

    test( 'is left to the engine by default : `undefined` would take it away' , () => expect( 'attributionControl' in engine() ).toBe( false ) ) ;

    test( 'is folded, open or taken away on demand' , () =>
    {
        expect( engine( 'compact' ).attributionControl ).toEqual( { compact : true } ) ;
        expect( engine( true ).attributionControl ).toEqual( { compact : false } ) ;
        expect( engine( false ).attributionControl ).toBe( false ) ;
        expect( engine( '© Someone' ).attributionControl ).toBe( false ) ;
    } ) ;
} ) ;
