import { describe , expect , test } from 'bun:test' ;

import chroma from 'chroma-js' ;

import iconInkOn from '../../../src/helpers/colors/iconInkOn' ;

import readableOn , { BLACK , WHITE } from '../../../src/helpers/colors/readableOn' ;

describe( 'iconInkOn' , () =>
{
    test( 'is white on the mid tones where a text is black' , () =>
    {
        for ( const color of [ '#0D9488' , '#3B82F6' , '#EF4444' , '#16A34A' ] )
        {
            expect( readableOn( color ) ).toBe( BLACK ) ;
            expect( iconInkOn( color ) ).toBe( WHITE ) ;
        }
    } ) ;

    test( 'is black on a pale colour, white on a dark one' , () =>
    {
        expect( iconInkOn( '#FDE68A' ) ).toBe( BLACK ) ;
        expect( iconInkOn( '#ffffff' ) ).toBe( BLACK ) ;
        expect( iconInkOn( '#1E293B' ) ).toBe( WHITE ) ;
        expect( iconInkOn( '#000000' ) ).toBe( WHITE ) ;
    } ) ;

    test( 'is black on the bright greens, where white is too pale' , () =>
    {
        expect( iconInkOn( '#0fd200' ) ).toBe( BLACK ) ;
        expect( iconInkOn( '#00c800' ) ).toBe( BLACK ) ;
    } ) ;

    test( 'never goes under a contrast of 3' , () =>
    {
        for ( let red = 0 ; red < 256 ; red += 51 )
        {
            for ( let green = 0 ; green < 256 ; green += 15 )
            {
                for ( let blue = 0 ; blue < 256 ; blue += 51 )
                {
                    const color = chroma( red , green , blue ).hex() ;
                    expect( chroma.contrast( color , iconInkOn( color ) ) ).toBeGreaterThanOrEqual( 3 ) ;
                }
            }
        }
    } ) ;

    test( 'reads the other ways to write a colour' , () =>
    {
        expect( iconInkOn( 'teal' ) ).toBe( WHITE ) ;
        expect( iconInkOn( 'rgb(13,148,136)' ) ).toBe( WHITE ) ;
        expect( iconInkOn( '#088' ) ).toBe( WHITE ) ;
    } ) ;

    test( 'is black when it is not a colour' , () =>
    {
        for ( const value of [ undefined , null , '' , 'nope' , 'var(--color-primary)' ] )
        {
            expect( iconInkOn( value ) ).toBe( BLACK ) ;
        }
    } ) ;
} ) ;
