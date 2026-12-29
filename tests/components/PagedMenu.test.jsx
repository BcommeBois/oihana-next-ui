import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import NavigationProvider from '../../src/contexts/navigation/provider' ;

import { COLLAPSE , DIVIDER , LINK } from '../../src/contexts/navigation/types' ;

import PagedMenu from '../../src/components/menus/PagedMenu' ;

import Collapse     from '../../src/display/ui/navigation/Collapse' ;
import PagedContext from '../../src/display/ui/navigation/PagedContext' ;

import { withLocale } from '../support/locale' ;
import { withRoute }  from '../support/route' ;

const ITEMS =
[
    { id : 'sales' , type : COLLAPSE , label : 'Sales' , items : [ { id : 'orders' , type : LINK , label : 'Orders' , path : '/orders' } ] } ,
    { id : 'line' , type : DIVIDER } ,
] ;

const under = ( mode , children ) => renderToStaticMarkup( withRoute( '/orders' , withLocale( {} ,
    <NavigationProvider defaultMode={ mode } defaultNavigation={ ITEMS }>{ children }</NavigationProvider> ) ) ) ;

describe( 'PagedMenu' , () =>
{
    test( 'starts at its first level, whatever the provider opens' , () =>
    {
        for ( const mode of [ 'open' , 'auto' ] )
        {
            expect( under( mode , <Collapse { ...ITEMS[ 0 ] } /> ) ).toContain( '<details open=""' ) ;
            expect( under( mode , <PagedMenu items={ ITEMS } /> ) ).not.toContain( '<details open' ) ;
        }
    } ) ;

    test( 'names the level it leaves, once it is open' , () =>
    {
        const draw = ( opened , label = 'Sales' ) => under( 'closed' ,
            <PagedContext value={ { getBackLabel : name => `Back: ${ name }` , opened , setOpen : () => {} } }>
                <Collapse { ...ITEMS[ 0 ] } label={ label } />
            </PagedContext> ) ;

        expect( draw( { sales : true } ) ).toContain( 'aria-label="Back: Sales"' ) ;
        expect( draw( { sales : true } ) ).toContain( '<details open=""' ) ;
        expect( draw( {} ) ).not.toContain( 'aria-label' ) ;
    } ) ;

    test( 'leaves a group without an id to the browser' , () =>
        expect( under( 'open' , <PagedMenu items={ [ { ...ITEMS[ 0 ] , id : undefined } ] } /> ) ).not.toContain( '<details open' ) ) ;

    test( 'draws nothing without items' , () =>
        expect( under( 'open' , <PagedMenu items={ [] } storageKey="menu" /> ) ).toBe( '' ) ) ;
} ) ;
