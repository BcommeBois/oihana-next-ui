import '../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import BottomSheet , { leadsOut } from '../../src/components/modals/BottomSheet' ;

import { withLocale } from '../support/locale' ;

test( 'a bottom sheet has the name it is given' , () =>
{
    expect( renderToStaticMarkup( withLocale( {} , <BottomSheet ariaLabel="Settings">rows</BottomSheet> ) ) ).toMatch( /<dialog[^>]*aria-label="Settings"/ ) ;
} ) ;

/** An element that knows what it holds. */
const make = ( ...children ) =>
{
    const node = { firstElementChild : children[ 0 ] ?? null } ;
    node.contains = other => other === node || children.some( child => child.contains( other ) ) ;
    return node ;
} ;

test( 'a click on the backdrop leads out, and not one on what is opened from the sheet' , () =>
{
    const row      = make() ;
    const panel    = make( row ) ;
    const box      = make( panel ) ;
    const backdrop = make() ;
    const day      = make() ;
    const calendar = make( day ) ;
    const dialog   = make( backdrop , box , calendar ) ;

    const out = target => leadsOut( target , { dialog , panel } ) ;

    expect( [ backdrop , box ].map( out ) ).toEqual( [ true , true ] ) ;

    // The dialog itself : a press in the panel, let go on the backdrop.
    expect( [ panel , row , calendar , day , dialog ].map( out ) ).toEqual( [ false , false , false , false , false ] ) ;
} ) ;
