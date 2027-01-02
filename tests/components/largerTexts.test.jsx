import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import BarList from '../../src/components/metrics/BarList' ;
import Dock    from '../../src/components/menus/Dock' ;

const tokens = ( html , pattern ) => html.match( pattern )[ 1 ].split( ' ' ) ;

describe( 'room for larger texts' , () =>
{
    test( 'the value of a BarList goes under its name' , () =>
    {
        const html = renderToStaticMarkup( <BarList data={ [ { name : 'Direct' , value : 8996 } ] } /> ) ;

        expect( tokens( html , /class="(group relative[^"]*)"/ ) ).toContain( 'text-large:col-span-2' ) ;
        expect( tokens( html , /class="([^"]*tabular-nums[^"]*)"/ ) ).toContain( 'text-large:col-span-2' ) ;
    } ) ;

    test( 'a dock keeps its labels apart, each at the size its item has room for' , () =>
    {
        const html = renderToStaticMarkup( <Dock items={ [ { id : 'home' , label : 'Home' } ] } position="relative" /> ) ;

        expect( tokens( html , /<button[^>]*class="([^"]*)"/ ) ).toContain( 'min-w-0' ) ;

        const label = tokens( html , /class="(dock-label[^"]*)"/ ) ;

        expect( label ).toContain( 'truncate' ) ;
        expect( label.some( name => name.startsWith( 'text-large:text-[clamp(' ) && name.includes( 'cqi' ) ) ).toBe( true ) ;
    } ) ;

    test( 'the buttons of a dock go one under the other when they do not fit' , () =>
    {
        const html = renderToStaticMarkup( <Dock items={ [ { id : 'ok' , label : 'Confirm' } ] } position="relative" variant="actions" /> ) ;

        expect( tokens( html , /class="(dock[^"]*)"/ ) ).toContain( 'flex-wrap' ) ;
        expect( tokens( html , /class="(flex min-w-[^"]*)"/ ) ).toContain( 'min-w-min' ) ;
    } ) ;
} ) ;
