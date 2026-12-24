import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import TableSortHeader from '../../src/components/layouts/TableSortHeader' ;

const render = props => renderToStaticMarkup(
    <table><thead><tr><TableSortHeader column="total" label="Total" { ...props } /></tr></thead></table>
) ;

describe( 'TableSortHeader' , () =>
{
    test( 'the cell says the sort' , () =>
    {
        expect( render( { sort : 'total' } ) ).toContain( '<th aria-sort="ascending"' ) ;
        expect( render( { ascending : false , sort : 'total' } ) ).toContain( '<th aria-sort="descending"' ) ;
        expect( render( { sort : 'name' } ) ).toContain( '<th aria-sort="none"' ) ;
    } ) ;

    test( 'no sign on the other columns, unless asked for' , () =>
    {
        expect( render( { sort : 'name' } ) ).not.toContain( '<svg' ) ;
        expect( render( { hint : true , sort : 'name' } ) ).toMatch( /<svg[^>]*aria-hidden="true"/ ) ;
    } ) ;

    test( 'the sorted column looks the same with or without the hint' , () =>
    {
        expect( render( { hint : true , sort : 'total' } ) ).toBe( render( { sort : 'total' } ) ) ;
    } ) ;
} ) ;
