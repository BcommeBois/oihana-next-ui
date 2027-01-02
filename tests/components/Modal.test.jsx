import '../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Modal from '../../src/components/modals/Modal' ;

import { withLocale } from '../support/locale' ;

const render = props => renderToStaticMarkup( withLocale( {} , <Modal open title="Title" { ...props }>Words</Modal> ) ) ;

/** The classes of what holds the content. */
const contentOf = html => /<div class="([^"]*)">Words</.exec( html )?.[ 1 ] ?? '' ;

test( 'what takes the focus is scrolled out from under the header and the footer that stay' , () =>
{
    const classes = contentOf( render() ) ;

    expect( classes ).toContain( '[--focus-room-top:5.5rem]' ) ;
    expect( classes ).toContain( '[--focus-room-bottom:5.5rem]' ) ;
} ) ;

test( 'no room is kept for a header or a footer that is not there' , () =>
{
    const classes = contentOf( render( { showFooter : false , showHeader : false } ) ) ;

    expect( classes ).toContain( 'overflow-y-auto' ) ;
    expect( classes ).not.toContain( '--focus-room' ) ;
} ) ;

test( 'nor with a footer of its own : the content then scrolls between the two' , () =>
{
    const classes = contentOf( render( { footerNode : <p>Footer</p> } ) ) ;

    expect( classes ).toContain( 'flex-1' ) ;
    expect( classes ).not.toContain( '--focus-room' ) ;
} ) ;
