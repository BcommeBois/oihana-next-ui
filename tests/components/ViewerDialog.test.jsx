import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ViewerDialog from '../../src/components/modals/ViewerDialog' ;

const render = props => renderToStaticMarkup( <ViewerDialog fit { ...props }>content</ViewerDialog> ) ;

describe( 'ViewerDialog' , () =>
{
    test( 'a sheet sits at the bottom, then in the middle from the breakpoint' , () =>
    {
        const html = render( { sheet : true } ) ;

        expect( html ).toContain( 'modal-bottom sm:modal-middle' ) ;
        expect( html ).toContain( 'max-h-[85dvh]' ) ;
        expect( html ).not.toContain( 'rounded-none' ) ;

        expect( render( { fullScreenBreakpoint : 'md' , sheet : true } ) ).toContain( 'modal-bottom md:modal-middle' ) ;
    } ) ;

    test( 'not without it, nor on the whole screen, nor with no breakpoint' , () =>
    {
        for ( const props of [ {} , { presentation : 'fullscreen' , sheet : true } , { fullScreenBreakpoint : null , sheet : true } ] )
        {
            expect( render( props ) ).not.toContain( 'modal-bottom' ) ;
        }
    } ) ;
} ) ;
