import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Status from '../../src/components/Status' ;

describe( 'Status' , () =>
{
    test( 'alone, the mark has a name a reader can say' , () =>
    {
        expect( renderToStaticMarkup( <Status color="success" /> ) ).toMatch( /<div aria-label="success" role="img"/ ) ;
        expect( renderToStaticMarkup( <Status color="#ff0000" /> ) ).toContain( 'aria-label="status"' ) ;
    } ) ;

    test( 'beside a label, the mark is silent unless it is named' , () =>
    {
        expect( renderToStaticMarkup( <Status color="success" label="Online" /> ) ).not.toContain( 'aria-label' ) ;
        expect( renderToStaticMarkup( <Status color="success" label="Online" ping /> ) ).not.toContain( 'aria-label' ) ;
        expect( renderToStaticMarkup( <Status ariaLabel="Up" color="success" label="Server" /> ) ).toMatch( /aria-label="Up" role="img"/ ) ;
    } ) ;
} ) ;
