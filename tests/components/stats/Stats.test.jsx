import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Stats from '../../../src/components/stats/Stats' ;

const ITEMS = [ { id : 'a' , title : 'Visits' , value : '12' } , { id : 'b' , title : 'Users' , value : '4' } ] ;

const VERTICAL = 'stats-vertical' ;

const classes = html => html.match( /class="([^"]*)"/ )[ 1 ].split( ' ' ) ;

describe( 'Stats' , () =>
{
    test( 'scrolls sideways unless asked' , () =>
    {
        expect( classes( renderToStaticMarkup( <Stats items={ ITEMS } /> ) ) ).toEqual( [ 'stats' ] ) ;
        expect( classes( renderToStaticMarkup( <Stats direction="vertical" items={ ITEMS } /> ) ) ).toContain( VERTICAL ) ;
    } ) ;

    test( 'wrap : the blocks go to the next line, and the direction is left aside' , () =>
    {
        const html  = renderToStaticMarkup( <Stats className="shadow" direction="vertical" items={ ITEMS } wrap /> ) ;
        const names = classes( html ) ;

        for ( const name of [ 'stats' , 'flex-wrap' , '*:border-0' , '*:border-s' , '*:border-t' , '*:border-dashed' , 'shadow' ] )
        {
            expect( names ).toContain( name ) ;
        }

        expect( names ).not.toContain( VERTICAL ) ;
        expect( html ).not.toContain( ' wrap=' ) ;
    } ) ;

    test( 'columns : a number, or one by breakpoint, before wrap and direction' , () =>
    {
        const names = classes( renderToStaticMarkup( <Stats columns={ 2 } direction="vertical" items={ ITEMS } wrap /> ) ) ;

        for ( const name of [ 'stats' , 'grid' , 'grid-flow-row' , 'grid-cols-2' , '*:border-0' , '*:border-e' , '*:border-b' ] )
        {
            expect( names ).toContain( name ) ;
        }

        expect( names ).not.toContain( 'flex-wrap' ) ;
        expect( names ).not.toContain( VERTICAL ) ;

        const html = renderToStaticMarkup( <Stats columns={ { xs : 1 , sm : 2 , xl : 4 } } items={ ITEMS } /> ) ;

        expect( classes( html ).filter( name => name.includes( 'grid-cols-' ) ) ).toEqual( [ 'grid-cols-1' , 'sm:grid-cols-2' , 'xl:grid-cols-4' ] ) ;
        expect( html ).not.toContain( ' columns=' ) ;
    } ) ;
} ) ;
