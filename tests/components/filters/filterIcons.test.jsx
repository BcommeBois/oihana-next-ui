import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { MdFlag , MdSouth } from 'react-icons/md' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FilterBar    from '../../../src/components/filters/FilterBar' ;
import FilterChip   from '../../../src/components/filters/FilterChip' ;
import FilterOption from '../../../src/components/filters/FilterOption' ;

import { CHOICES } from '../../../src/helpers/filters/filterTypes' ;

const COLOR = '#0D9488' ;
const SRC   = '/icons/house.svg' ;
const MASK  = 'mask:url(' ;

const option = props => renderToStaticMarkup( <FilterOption label="House" { ...props } /> ) ;
const chip   = props => renderToStaticMarkup( <FilterChip animate={ false } { ...props }>House</FilterChip> ) ;

describe( 'the icon of a filter option' , () =>
{
    test( 'is drawn on its colour, in place of the dot' , () =>
    {
        for ( const draw of [ option , chip ] )
        {
            const html = draw( { color : COLOR , iconSrc : SRC } ) ;

            expect( html ).toContain( MASK ) ;
            expect( html ).toContain( `background-color:${ COLOR };color:#ffffff` ) ;
            expect( html ).not.toContain( 'size-2.5 ' ) ;
        }
    } ) ;

    test( 'leaves the dot, or nothing, without an address' , () =>
    {
        for ( const draw of [ option , chip ] )
        {
            for ( const iconSrc of [ undefined , null , '' ] )
            {
                const html = draw( { color : COLOR , iconSrc } ) ;

                expect( html ).not.toContain( MASK ) ;
                expect( html ).toContain( 'size-2.5' ) ;
                expect( html ).toContain( `background-color:${ COLOR }` ) ;
                expect( draw( { iconSrc } ) ).not.toContain( 'background-color' ) ;
            }
        }
    } ) ;

    test( 'keeps its space in a list where others have one' , () =>
    {
        const html = option( { color : COLOR , iconSpace : true } ) ;

        expect( html ).toContain( 'size-5' ) ;
        expect( html ).not.toContain( MASK ) ;
        expect( option( { iconSpace : true } ) ).toContain( 'border-dashed' ) ;
    } ) ;

    test( 'goes from the option to its chip, without the icon of the criterion' , () =>
    {
        const bar = options => renderToStaticMarkup(
            <FilterBar filters={ [ { icon : MdFlag , id : 'kind' , label : 'Kind' , options , type : CHOICES , value : [ 'a' ] } ] } />
        ) ;

        const glyphs = html => html.match( /<svg/g ).length ;

        const plain = bar( [ { id : 'a' , name : 'House' } ] ) ;
        const drawn = bar( [ { iconSrc : SRC , id : 'a' , name : 'House' } ] ) ;

        expect( plain ).not.toContain( MASK ) ;
        expect( drawn ).toContain( MASK ) ;
        expect( glyphs( drawn ) ).toBe( glyphs( plain ) - 1 ) ;
    } ) ;

    test( 'leaves the icon written in the code where it was' , () =>
    {
        expect( chip( { icon : MdSouth , iconSrc : SRC } ).match( /<svg/g ) ).toHaveLength( 2 ) ;
    } ) ;
} ) ;
