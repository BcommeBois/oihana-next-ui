import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Layout  from '../../../src/components/layouts/Layout' ;
import Masonry from '../../../src/components/layouts/Masonry' ;

const cards = count => [ ...new Array( count ).keys() ].map( id => <i key={ id }>{ id }</i> ) ;

/**
 * The cards of each column, read from the markup.
 */
const columnsOf = element =>
    renderToStaticMarkup( element )
        .split( '<div' )
        .slice( 2 )
        .map( column => [ ...column.matchAll( /<i>(\d+)<\/i>/g ) ].map( match => Number( match[ 1 ] ) ) ) ;

describe( 'Masonry' , () =>
{
    test( 'by default the children are dealt in turn' , () =>
    {
        expect( columnsOf( <Masonry columns={ 3 }>{ cards( 5 ) }</Masonry> ) ).toEqual( [ [ 0 , 3 ] , [ 1 , 4 ] , [ 2 ] ] ) ;
    } ) ;

    test( 'one child alone is laid out too' , () =>
    {
        expect( columnsOf( <Masonry columns={ 2 }><i>7</i></Masonry> ) ).toEqual( [ [ 7 ] , [] ] ) ;
    } ) ;

    test( 'with `itemHeights`, each child goes to the shortest column' , () =>
    {
        expect( columnsOf( <Masonry columns={ 2 } itemHeights={ [ 3 , 1 , 1 , 1 ] }>{ cards( 4 ) }</Masonry> ) ).toEqual( [ [ 0 ] , [ 1 , 2 , 3 ] ] ) ;
    } ) ;

    test( 'a child that renders nothing takes no room' , () =>
    {
        expect( columnsOf( <Masonry columns={ 2 } itemHeights={ [ 5 , 1 , 1 ] }>{ false }<i>1</i><i>2</i></Masonry> ) ).toEqual( [ [ 1 ] , [ 2 ] ] ) ;
    } ) ;

    test( 'Layout hands the heights to its masonry, and to nothing else' , () =>
    {
        expect( columnsOf( <Layout columns={ 2 } display="masonry" itemHeights={ [ 3 , 1 , 1 ] }>{ cards( 3 ) }</Layout> ) ).toEqual( [ [ 0 ] , [ 1 , 2 ] ] ) ;
        expect( renderToStaticMarkup( <Layout columns={ 2 } display="grid" itemHeights={ [ 3 , 1 , 1 ] }>{ cards( 3 ) }</Layout> ) ).not.toContain( 'itemHeights' ) ;
    } ) ;
} ) ;
