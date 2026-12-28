import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LinkTabs from '../../../src/components/tabs/LinkTabs' ;

import ResponsiveLinkTabs , { COMPACT_CLASSES } from '../../../src/components/tabs/ResponsiveLinkTabs' ;

import linkTabs from '../../../src/@locale/components/linkTabs' ;

import resolvePlacement from '../../../src/components/tabs/helpers/resolvePlacement' ;
import splitTabs        from '../../../src/components/tabs/helpers/splitTabs' ;

import { withLocale } from '../../support/locale' ;
import { withRoute }  from '../../support/route' ;

const TABS =
[
    { id : 'home' , href : '/a' , label : 'Home' , exact : true } ,
    { id : 'reports' , label : 'Reports' , children : [ { id : 'day' , href : '/a/day' , label : 'Day' } , { id : 'week' , href : '/a/week' , label : 'Week' , count : 1284 } ] } ,
] ;

const render = ( address , tree , bundle = {} ) => renderToStaticMarkup( withLocale( bundle , withRoute( address , tree ) ) ) ;

/** The button of the narrow shape. */
const buttonOf = html => html.match( /<button aria-expanded="false" aria-haspopup="dialog".*?<\/button>/ )?.[ 0 ] ;

describe( 'ResponsiveLinkTabs' , () =>
{
    test( 'never folded, it writes what LinkTabs writes' , () =>
    {
        const props = { className : 'mb-4' , pendingIndicator : true , tabs : TABS } ;

        expect( render( '/a/week' , <ResponsiveLinkTabs { ...props } compactBelow={ false } placement="end" /> ) ).toBe( render( '/a/week' , <LinkTabs { ...props } /> ) ) ;
    } ) ;

    test( 'each shape is hidden where the other shows' , () =>
    {
        for ( const [ compactBelow , { bar , button } ] of Object.entries( COMPACT_CLASSES ) )
        {
            const html = render( '/a' , <ResponsiveLinkTabs compactBelow={ compactBelow } tabs={ TABS } /> ) ;

            expect( html ).toContain( `class="tabs tabs-border ${ bar }"` ) ;
            expect( buttonOf( html ) ).toContain( ` ${ button }` ) ;
        }
    } ) ;

    test( 'the button names the open page, with its figure' , () =>
    {
        const button = buttonOf( render( '/a/week/3' , <ResponsiveLinkTabs tabs={ TABS } /> ) ) ;

        expect( button ).toContain( 'Week' ) ;
        expect( button ).toContain( '1,284' ) ;
        expect( button ).toContain( '<span class="sr-only">Change section</span>' ) ;
    } ) ;

    test( 'by parameter' , () =>
    {
        const tabs = [ { id : 'all' , value : null , label : 'All' } , { id : 'open' , value : 'open' , label : 'Open' } ] ;

        expect( buttonOf( render( '/a?status=open' , <ResponsiveLinkTabs paramName="status" tabs={ tabs } /> ) ) ).toContain( 'Open' ) ;
        expect( buttonOf( render( '/a' , <ResponsiveLinkTabs paramName="status" tabs={ tabs } /> ) ) ).toContain( 'All' ) ;
    } ) ;

    test( 'no page open : the title, given or of the locale' , () =>
    {
        const bundle = { components : { linkTabs : linkTabs.fr } } ;

        expect( buttonOf( render( '/z' , <ResponsiveLinkTabs tabs={ TABS } /> , bundle ) ) ).toContain( 'Rubriques' ) ;
        expect( buttonOf( render( '/z' , <ResponsiveLinkTabs tabs={ TABS } title="Pages" /> , bundle ) ) ).toContain( 'Pages' ) ;
    } ) ;

    test( 'hideSingle and allow, as LinkTabs reads them' , () =>
    {
        const allow = tab => tab.id === 'home' ;

        expect( render( '/a' , <ResponsiveLinkTabs hideSingle allow={ allow } tabs={ TABS } /> ) ).toBe( '' ) ;
        expect( buttonOf( render( '/a' , <ResponsiveLinkTabs tabs={ [] } /> ) ) ).toBeUndefined() ;
    } ) ;
} ) ;

describe( 'splitTabs' , () =>
{
    const page = id => ( { id , href : `/${ id }` } ) ;

    test( 'the pages alone, then the groups' , () =>
    {
        const { groups , pages , singles } = splitTabs( [ page( 'a' ) , { id : 'g' , label : 'Group' , children : [ page( 'b' ) , { id : 's' , children : [ page( 'c' ) , page( 'd' ) ] } ] } , page( 'e' ) ] ) ;

        expect( pages.map( tab => tab.id ) ).toEqual( [ 'a' , 'b' , 'c' , 'd' , 'e' ] ) ;
        expect( singles.map( tab => tab.id ) ).toEqual( [ 'a' , 'e' ] ) ;
        expect( groups.map( ( { id , label , pages : held } ) => [ id , label , held.length ] ) ).toEqual( [ [ 'g' , 'Group' , 3 ] ] ) ;
    } ) ;

    test( 'a group of one page is that page, an empty one is nothing' , () =>
    {
        const { groups , singles } = splitTabs( [ page( 'a' ) , { id : 'g' , children : [ page( 'b' ) ] } , { id : 'h' , children : [] } ] ) ;

        expect( groups ).toEqual( [] ) ;
        expect( singles.map( tab => tab.id ) ).toEqual( [ 'a' , 'b' ] ) ;
    } ) ;
} ) ;

describe( 'resolvePlacement' , () =>
{
    test( 'one side, or one by width' , () =>
    {
        const placement = { xs : 'bottom' , md : 'end' , xxl : 'start' } ;

        expect( resolvePlacement( 'start' ) ).toBe( 'start' ) ;
        expect( resolvePlacement( placement , { sm : true } ) ).toBe( 'bottom' ) ;
        expect( resolvePlacement( placement , { sm : true , md : true , lg : true } ) ).toBe( 'end' ) ;
        expect( resolvePlacement( placement , { sm : true , md : true , lg : true , xl : true , '2xl' : true } ) ).toBe( 'start' ) ;
    } ) ;

    test( 'the bottom for a side it does not know' , () =>
    {
        expect( resolvePlacement( undefined ) ).toBe( 'bottom' ) ;
        expect( resolvePlacement( 'top' ) ).toBe( 'bottom' ) ;
        expect( resolvePlacement( { md : 'end' } ) ).toBe( 'bottom' ) ;
    } ) ;
} ) ;
