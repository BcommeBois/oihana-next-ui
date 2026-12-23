import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ModalFooter from '../../src/components/modals/ModalFooter' ;

import { withLocale } from '../support/locale' ;

const noop = () => {} ;

/** The markup of a footer. */
const render = props => renderToStaticMarkup( withLocale( {} , <ModalFooter { ...props } /> ) ) ;

describe( 'ModalFooter' , () =>
{
    test( 'the status is written in full : it wraps, it is never cut' , () =>
    {
        const status = 'This name is already taken here. Choose another one.' ;
        const markup = render( { agree : 'Save' , onAgree : noop , status } ) ;

        expect( markup ).toContain( status ) ;
        expect( markup ).not.toContain( 'truncate' ) ;
    } ) ;

    test( 'the status comes first, then the disagree button, then the agree button' , () =>
    {
        const markup = render( { agree : 'Save' , disagree : 'Cancel' , onAgree : noop , onDisagree : noop , status : 'Unsaved' } ) ;

        const places = [ 'Unsaved' , 'Cancel' , 'Save' ].map( word => markup.indexOf( word ) ) ;

        expect( places ).not.toContain( -1 ) ;
        expect( places ).toEqual( [ ...places ].sort( ( a , b ) => a - b ) ) ;
    } ) ;

    test( 'a button is drawn only when its handler is given' , () =>
    {
        const markup = render( { agree : 'Close' , disagree : 'Cancel' , onAgree : noop } ) ;

        expect( markup.match( /<button/g ) ).toHaveLength( 1 ) ;
        expect( markup ).not.toContain( 'Cancel' ) ;
    } ) ;

    test( 'an empty status draws no line' , () =>
    {
        expect( render( { agree : 'Close' , onAgree : noop , status : '' } ) ).not.toContain( '<span class="min-w-0' ) ;
    } ) ;
} ) ;
