import { describe , expect , test } from 'bun:test' ;

import getPortalContainer from '../../../src/helpers/fullscreen/getPortalContainer' ;

/** An element that knows its parent and what it holds. */
const element = ( ...children ) =>
{
    const node = { contains : other => other === node || children.some( child => child.contains( other ) ) , parentNode : null } ;

    for ( const child of children )
    {
        child.parentNode = node ;
    }

    return node ;
} ;

describe( 'getPortalContainer' , () =>
{
    test( 'the body, or the element in full screen' , () =>
    {
        const dialog = element() ;
        const page   = element() ;
        const body   = element( page , dialog ) ;

        expect( getPortalContainer( null , dialog , body ) ).toBe( body ) ;
        expect( getPortalContainer( page , dialog , body ) ).toBe( page ) ;
        expect( getPortalContainer( page , null , body ) ).toBe( page ) ;
    } ) ;

    test( 'a video of the dialog in full screen : the dialog stays where it is' , () =>
    {
        const video  = element() ;
        const dialog = element( video ) ;
        const body   = element( dialog ) ;

        expect( getPortalContainer( video , dialog , body ) ).toBe( body ) ;
    } ) ;

    test( 'the same, in a page already in full screen' , () =>
    {
        const video  = element() ;
        const dialog = element( video ) ;
        const page   = element( dialog ) ;

        expect( getPortalContainer( video , dialog , element( page ) ) ).toBe( page ) ;
    } ) ;
} ) ;
