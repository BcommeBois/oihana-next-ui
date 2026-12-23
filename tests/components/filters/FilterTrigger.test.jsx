import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FilterTrigger from '../../../src/components/filters/FilterTrigger' ;

const render = props => renderToStaticMarkup( <FilterTrigger { ...props }>Status</FilterTrigger> ) ;

describe( 'FilterTrigger' , () =>
{
    test( 'says whether its panel is open' , () =>
    {
        expect( render() ).toContain( 'aria-expanded="false"' ) ;
        expect( render( { isOpen : true } ) ).toContain( 'aria-expanded="true"' ) ;
        expect( render() ).not.toContain( 'aria-pressed' ) ;
    } ) ;

    test( 'a toggle has no panel : it says whether it is pressed' , () =>
    {
        expect( render( { toggle : true , active : true } ) ).toContain( 'aria-pressed="true"' ) ;
        expect( render( { toggle : true } ) ).toContain( 'aria-pressed="false"' ) ;
        expect( render( { toggle : true } ) ).not.toContain( 'aria-expanded' ) ;
    } ) ;

    test( 'takes the colour once applied' , () =>
    {
        expect( render( { active : true } ) ).toMatch( /class="[^"]*btn-soft[^"]*"/ ) ;
        expect( render( { active : true } ) ).toContain( 'btn-primary' ) ;
        expect( render() ).not.toContain( 'btn-primary' ) ;
        expect( render() ).not.toContain( 'btn-soft' ) ;
    } ) ;

    test( 'shows its number of choices from two on' , () =>
    {
        expect( render( { active : true , count : 1 } ) ).not.toContain( 'badge' ) ;
        expect( render( { active : true , count : 2 } ) ).toMatch( /badge[^>]*>2</ ) ;
    } ) ;
} ) ;
