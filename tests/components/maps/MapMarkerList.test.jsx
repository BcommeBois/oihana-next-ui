import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import MapMarkerList from '../../../src/components/maps/MapMarkerList' ;

const SITES =
[
    { id : 'a' , latitude : 48.85 , longitude : 2.35 , name : 'Alpha' } ,
    { id : 'x' , name : 'Nowhere' } ,
    { id : 'b' , latitude : 48.86 , longitude : 2.36 , name : 'Beta' } ,
    { id : 'c' , latitude : 48.87 , longitude : 2.37 } ,
] ;

const noop = () => null ;

const render = props => renderToStaticMarkup( <MapMarkerList items={ SITES } onSelect={ noop } { ...props } /> ) ;

// Draws the list, and hands its rows over.
const Probe = ( { onRows , props } ) =>
{
    const tree = MapMarkerList( props ) ;
    onRows( tree.props.children.props.children ) ;
    return tree ;
} ;

const rowsOf = props =>
{
    let rows ;
    renderToStaticMarkup( <Probe onRows={ found => { rows = found ; } } props={ { items : SITES , ...props } } /> ) ;
    return rows ;
} ;

const makeMap = zoom =>
{
    const moves = [] ;
    return { mapRef : { current : { easeTo : move => moves.push( move ) , getZoom : () => zoom } } , moves } ;
} ;

describe( 'MapMarkerList' , () =>
{
    test( 'lists what can be placed, in order, and names what has no name' , () =>
    {
        const html = render() ;

        expect( html ).not.toContain( 'Nowhere' ) ;
        expect( html.match( /role="option"/g ) ).toHaveLength( 3 ) ;
        expect( html.indexOf( 'Alpha' ) ).toBeLessThan( html.indexOf( 'Beta' ) ) ;
        expect( html ).toContain( 'Place 3' ) ;
        expect( html ).toContain( 'aria-label="Places on the map"' ) ;
    } ) ;

    test( 'is one stop of the keyboard, on the selected place' , () =>
    {
        const stops = props => rowsOf( { onSelect : noop , ...props } ).map( row => row.props.tabIndex ) ;

        expect( stops() ).toEqual( [ 0 , -1 , -1 ] ) ;
        expect( stops( { selected : 'b' } ) ).toEqual( [ -1 , 0 , -1 ] ) ;
        expect( stops( { selected : SITES[ 3 ] } ) ).toEqual( [ -1 , -1 , 0 ] ) ;
        expect( stops( { selected : 'x' } ) ).toEqual( [ 0 , -1 , -1 ] ) ;
        expect( render( { selected : 'b' } ).match( /aria-selected="true"/g ) ).toHaveLength( 1 ) ;
    } ) ;

    test( 'gives the place chosen, and moves the map to it without ever zooming out' , () =>
    {
        const chosen = [] ;
        const near   = makeMap( 16 ) ;
        const far    = makeMap( 9 ) ;
        const still  = makeMap( 9 ) ;

        rowsOf( { mapRef : near.mapRef , onSelect : ( item , point ) => chosen.push( [ item.id , point.latitude ] ) , zoom : 14 } )[ 1 ].props.onClick() ;
        rowsOf( { mapRef : far.mapRef , zoom : 14 } )[ 1 ].props.onClick() ;
        rowsOf( { mapRef : still.mapRef } )[ 1 ].props.onClick() ;

        expect( chosen ).toEqual( [ [ 'b' , 48.86 ] ] ) ;
        expect( near.moves ).toEqual( [ { center : [ 2.36 , 48.86 ] , zoom : 16 } ] ) ;
        expect( far.moves[ 0 ].zoom ).toBe( 14 ) ;
        expect( still.moves ).toEqual( [ { center : [ 2.36 , 48.86 ] } ] ) ;
    } ) ;

    test( 'chooses with Enter and Space, and leaves the shortcuts alone' , () =>
    {
        const chosen  = [] ;
        const press   = ( key , props ) =>
        {
            const event = { key , prevented : false , preventDefault() { this.prevented = true ; } , ...props } ;
            rowsOf( { onSelect : item => chosen.push( item.id ) } )[ 0 ].props.onKeyDown( event ) ;
            return event.prevented ;
        } ;

        expect( press( 'Enter' ) ).toBe( true ) ;
        expect( press( ' ' ) ).toBe( true ) ;
        expect( press( 'Enter' , { metaKey : true } ) ).toBe( false ) ;
        expect( press( 'Tab' ) ).toBe( false ) ;
        expect( press( 'ArrowDown' ) ).toBe( true ) ;
        expect( chosen ).toEqual( [ 'a' , 'a' ] ) ;
    } ) ;

    test( 'shows the marker of each place, and a second line' , () =>
    {
        const html = render( { description : item => `Site ${ item.id }` , markerProps : item => ( { children : 7 , color : 'error' , title : `The ${ item.id }` } ) } ) ;

        expect( html ).toContain( 'bg-error' ) ;
        expect( html ).toContain( '>7<' ) ;
        expect( html ).toContain( 'The a' ) ;
        expect( html ).toContain( 'Site a' ) ;
        expect( html ).not.toContain( 'Alpha' ) ;
        expect( render( { markerProps : () => ( { background : '#000000' } ) } ) ).toContain( 'background:#000000' ) ;
    } ) ;

    test( 'is a plain list when there is nothing to choose' , () =>
    {
        const html = render( { onSelect : undefined } ) ;

        expect( html ).not.toContain( 'role=' ) ;
        expect( html ).not.toContain( 'tabindex' ) ;
    } ) ;

    test( 'hides until the keyboard enters it, and says when it is empty' , () =>
    {
        expect( render( { visible : false } ) ).toContain( 'focus-within:not-sr-only' ) ;
        expect( render() ).not.toContain( 'sr-only' ) ;
        expect( render( { items : [ {} ] } ) ).toContain( 'No place to show' ) ;
        expect( render( { emptyLabel : 'Nothing' , items : null } ) ).toContain( 'Nothing' ) ;
    } ) ;
} ) ;
