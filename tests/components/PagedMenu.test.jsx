import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import NavigationProvider from '../../src/contexts/navigation/provider' ;

import { COLLAPSE , DIVIDER , LINK } from '../../src/contexts/navigation/types' ;

import PagedMenu from '../../src/components/menus/PagedMenu' ;

import Collapse     from '../../src/display/ui/navigation/Collapse' ;
import PagedContext from '../../src/display/ui/navigation/PagedContext' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import { runHook }    from '../support/hook' ;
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

    test( 'keeps its level on the device, and finds it again' , () =>
    {
        const kept   = Object.getOwnPropertyDescriptor( globalThis , 'window' ) ;
        const values = new Map() ;

        const localStorage = { getItem : key => values.get( key ) ?? null , setItem : ( key , value ) => values.set( key , value ) } ;

        Object.defineProperty( globalThis , 'window' , { configurable : true , value : { localStorage } } ) ;

        const open = storageKey =>
        {
            const { props , type : Levels } = PagedMenu( { items : ITEMS , storageKey } ) ;
            const view = runHook( () => Levels( props ) , new Map( [ [ LocaleContext , { getLocale : ( _ , otherwise ) => otherwise } ] ] ) ) ;
            return () => view.current.props.value ;
        } ;

        try
        {
            const first = open( 'menu' ) ;

            expect( first().opened ).toEqual( {} ) ;
            first().setOpen( 'sales' , true ) ;
            expect( first().opened ).toEqual( { sales : true } ) ;

            expect( open( 'menu' )().opened ).toEqual( { sales : true } ) ;
            expect( open( 'other' )().opened ).toEqual( {} ) ;
            expect( open()().opened ).toEqual( {} ) ;
        }
        finally
        {
            delete globalThis.window ;
            if ( kept ) { Object.defineProperty( globalThis , 'window' , kept ) ; }
        }
    } ) ;

    test( 'draws nothing without items' , () =>
        expect( under( 'open' , <PagedMenu items={ [] } storageKey="menu" /> ) ).toBe( '' ) ) ;
} ) ;
