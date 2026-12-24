import '../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import BottomSheet from '../../src/components/modals/BottomSheet' ;

import { withLocale } from '../support/locale' ;

test( 'a bottom sheet has the name it is given' , () =>
{
    expect( renderToStaticMarkup( withLocale( {} , <BottomSheet ariaLabel="Settings">rows</BottomSheet> ) ) ).toMatch( /<dialog[^>]*aria-label="Settings"/ ) ;
} ) ;
