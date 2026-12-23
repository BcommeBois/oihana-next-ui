import { describe , expect , test } from 'bun:test' ;

import formatPeriod from '../../../src/helpers/filters/formatPeriod' ;
import formatRange  from '../../../src/helpers/filters/formatRange' ;

describe( 'formatPeriod' , () =>
{
    test( 'both ends, one end, one day, nothing' , () =>
    {
        expect( formatPeriod( { from : '2026-12-01' , to : '2026-12-23' } ) ).toBe( '2026-12-01 – 2026-12-23' ) ;
        expect( formatPeriod( { from : '2026-12-01' , to : null } ) ).toBe( 'Since 2026-12-01' ) ;
        expect( formatPeriod( { from : null , to : '2026-12-23' } ) ).toBe( 'Until 2026-12-23' ) ;
        expect( formatPeriod( { from : '2026-12-01' , to : '2026-12-01' } ) ).toBe( '2026-12-01' ) ;
        expect( formatPeriod( { from : null , to : null } ) ).toBe( '' ) ;
        expect( formatPeriod( null ) ).toBe( '' ) ;
    } ) ;

    test( 'takes the day and the words it is given, one by one' , () =>
    {
        const options = { formatDay : day => day.slice( 8 ) , texts : { since : 'Delivered since {0}' } } ;

        expect( formatPeriod( { from : '2026-12-01' } , options ) ).toBe( 'Delivered since 01' ) ;
        expect( formatPeriod( { to : '2026-12-23' } , options ) ).toBe( 'Until 23' ) ;
    } ) ;
} ) ;

describe( 'formatRange' , () =>
{
    test( 'both bounds, one bound, one number, nothing' , () =>
    {
        expect( formatRange( { min : 50 , max : 200 } ) ).toBe( '50 – 200' ) ;
        expect( formatRange( { min : 0 , max : null } ) ).toBe( '≥ 0' ) ;
        expect( formatRange( { max : 200 } ) ).toBe( '≤ 200' ) ;
        expect( formatRange( { min : 50 , max : 50 } ) ).toBe( '50' ) ;
        expect( formatRange( { min : null , max : null } , { unit : 'px' } ) ).toBe( '' ) ;
        expect( formatRange( null ) ).toBe( '' ) ;
    } ) ;

    test( 'writes the unit once, on the same line' , () =>
    {
        expect( formatRange( { min : 50 , max : 200 } , { format : value => `${ value }.0` , unit : 'px' } ) ).toBe( '50.0 – 200.0\u00a0px' ) ;
    } ) ;
} ) ;
