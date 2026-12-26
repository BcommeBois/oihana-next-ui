import { describe , expect , test } from 'bun:test' ;

import chroma from 'chroma-js' ;

import { resolveSegment } from '../../src/themes/components/labelBadge' ;
import { getSchedulerEventClasses , resolveEventColor } from '../../src/themes/components/scheduler' ;

/** The page and the text of daisyUI's two themes. */
const THEMES = [ { ink : '#18181b' , page : '#ffffff' } , { ink : '#ecf9ff' , page : '#1d232a' } ] ;

/** The least contrast of a text on its background. */
const CONTRAST = 4.5 ;

const COLORS = [] ;

for ( let red = 0 ; red < 256 ; red += 51 )
{
    for ( let green = 0 ; green < 256 ; green += 51 )
    {
        for ( let blue = 0 ; blue < 256 ; blue += 51 )
        {
            COLORS.push( chroma( red , green , blue ).hex() ) ;
        }
    }
}

/** What a browser makes of `color-mix( in oklab , color N% , other )`. */
const mix = ( value , { ink , page } ) =>
{
    const [ , color , percent , other ] = value.match( /^color-mix\(in oklab, (\S+) (\d+)%, (.+)\)$/ ) ;

    return chroma.mix( other === 'transparent' ? page : ink , color , percent / 100 , 'oklab' ) ;
} ;

const worst = read => Math.min( ...COLORS.flatMap( color => THEMES.map( theme => read( color , theme ) ) ) ) ;

describe( 'the text on a free colour' , () =>
{
    test( 'is black or white on a solid label badge' , () =>
    {
        expect( resolveSegment( { color : '#FACC15' } ).style.color ).toBe( '#000000' ) ;
        expect( resolveSegment( { color : '#1E293B' } ).style.color ).toBe( '#ffffff' ) ;

        expect( worst( color =>
        {
            const { backgroundColor , color : ink } = resolveSegment( { color } ).style ;
            return chroma.contrast( backgroundColor , ink ) ;
        } ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
    } ) ;

    test( 'is a tint of the theme on the other two' , () =>
    {
        expect( worst( ( color , theme ) =>
        {
            const { backgroundColor , color : ink } = resolveSegment( { color , style : 'soft' } ).style ;
            return chroma.contrast( mix( backgroundColor , theme ) , mix( ink , theme ) ) ;
        } ) ).toBeGreaterThanOrEqual( CONTRAST ) ;

        expect( worst( ( color , theme ) =>
            chroma.contrast( theme.page , mix( resolveSegment( { color , style : 'outline' } ).style.color , theme ) )
        ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
    } ) ;

    test( 'is the one of the theme on an event' , () =>
    {
        const { className , style } = getSchedulerEventClasses( { color : '#FACC15' } ) ;

        expect( className.split( ' ' ) ).toContain( 'text-base-content' ) ;
        expect( style.color ).toBeUndefined() ;
        expect( style.borderInlineStartColor ).toBe( '#FACC15' ) ;

        expect( worst( ( color , theme ) =>
            chroma.contrast( theme.ink , mix( resolveEventColor( color ).style.backgroundColor , theme ) )
        ) ).toBeGreaterThanOrEqual( CONTRAST ) ;
    } ) ;

    test( 'leaves the colours of the theme to their classes' , () =>
    {
        for ( const style of [ 'solid' , 'soft' , 'outline' ] )
        {
            expect( resolveSegment( { color : 'warning' , style } ).style ).toBeUndefined() ;
        }

        expect( resolveEventColor( 'warning' ).style ).toBeUndefined() ;
    } ) ;
} ) ;
