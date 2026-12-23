import { describe , expect , test } from 'bun:test' ;

import detectVolumeControl from '../../../src/helpers/players/detectVolumeControl' ;

describe( 'detectVolumeControl' , () =>
{
    test( 'a volume that holds can be set' , async () =>
    {
        expect( await detectVolumeControl( { volume : 1 } ) ).toBe( true ) ;
    } ) ;

    test( 'a volume that never moves cannot' , async () =>
    {
        expect( await detectVolumeControl( Object.freeze( { get volume() { return 1 ; } , set volume( _value ) {} } ) ) ).toBe( false ) ;
    } ) ;

    test( 'a volume that moves, then comes back, cannot either' , async () =>
    {
        const probe  = { volume : 1 } ;
        const answer = detectVolumeControl( probe ) ;

        probe.volume = 1 ;

        expect( await answer ).toBe( false ) ;
    } ) ;
} ) ;
