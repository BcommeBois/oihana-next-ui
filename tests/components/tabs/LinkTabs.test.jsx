import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LinkTabs from '../../../src/components/tabs/LinkTabs' ;

const TABS =
[
    { id : 'record' , href : '/books/42' , exact : true } ,
    { id : 'notes' , href : '/books/42/notes' , right : 'notes' } ,
] ;

const render = props => renderToStaticMarkup( <LinkTabs tabs={ TABS } { ...props } /> ) ;

describe( 'LinkTabs' , () =>
{
    test( 'hideSingle draws nothing for one tab left' , () =>
    {
        expect( render( { allow : tab => !tab.right , hideSingle : true } ) ).toBe( '' ) ;
        expect( render( { hideSingle : true , tabs : [] } ) ).toBe( '' ) ;
    } ) ;

    test( 'labels and counts by id' , () =>
    {
        const html = render( { counts : { notes : 7 } , labels : { notes : 'Notes' , record : 'Record' } } ) ;

        expect( html ).toContain( 'Record' ) ;
        expect( html ).toContain( 'Notes' ) ;
        expect( html ).toContain( '7' ) ;
    } ) ;

    test( 'allow keeps the tabs a reader may see' , () =>
    {
        const html = render( { allow : tab => !tab.right , labels : { notes : 'Notes' , record : 'Record' } } ) ;

        expect( html ).toContain( 'Record' ) ;
        expect( html ).not.toContain( 'Notes' ) ;
    } ) ;
} ) ;
