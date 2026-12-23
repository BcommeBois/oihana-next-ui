import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import NavigationContext from '../../../src/contexts/navigation/context' ;

import { LINK } from '../../../src/contexts/navigation/types' ;

import navigationSearch from '../../../src/@locale/components/navigationSearch' ;

import SearchResults    from '../../../src/components/search/SearchResults' ;
import NavigationSearch from '../../../src/display/ui/navigation/NavigationSearch' ;

import { withLocale } from '../../support/locale' ;

const MENU = { navigation : [ { id : 'photo' , type : LINK , label : 'Photo' , path : '/photo' } ] , pathname : '/' } ;

const render = bundle => renderToStaticMarkup( withLocale( bundle , <NavigationContext value={ MENU }><NavigationSearch><nav>The menu</nav></NavigationSearch></NavigationContext> ) ) ;

describe( 'NavigationSearch' , () =>
{
    test( 'the field above the menu, and the menu as it was' , () =>
    {
        const html = render( {} ) ;

        expect( html ).toMatch( /<input[^>]*role="combobox"/ ) ;
        expect( html ).toContain( 'aria-label="Find a page"' ) ;
        expect( html ).toContain( 'aria-expanded="false"' ) ;
        expect( html ).toContain( '<nav>The menu</nav>' ) ;
        expect( html ).not.toContain( 'class="hidden"' ) ;
        expect( html ).not.toContain( 'listbox' ) ;
    } ) ;

    test( 'its words come from the language' , () =>
    {
        expect( render( { components : { navigationSearch : navigationSearch.fr } } ) ).toContain( 'aria-label="Chercher une rubrique"' ) ;
        expect( Object.keys( navigationSearch.fr ) ).toEqual( Object.keys( navigationSearch.en ) ) ;
    } ) ;
} ) ;

describe( 'SearchResults' , () =>
{
    const items =
    [
        { label : 'Photo'  , parents : [ 'Components' , 'Media' ] , path : '/photo' } ,
        { label : 'Videos' , parents : [] , path : '/videos' } ,
    ] ;

    test( 'links, one of them chosen, each with its place' , () =>
    {
        const html = renderToStaticMarkup( <SearchResults activeIndex={ 1 } id="list" items={ items } label="Pages" /> ) ;

        expect( html ).toMatch( /role="listbox"/ ) ;
        expect( html.match( /<a [^>]*role="option"/g ) ).toHaveLength( 2 ) ;
        expect( html ).toContain( 'href="/photo"' ) ;
        expect( html ).toContain( 'Components › Media' ) ;
        expect( html.match( /aria-selected="true"[^>]*/g ) ).toHaveLength( 1 ) ;
        expect( html ).toMatch( /<a [^>]*id="list-result-1"/ ) ;
    } ) ;

    test( 'nothing without a result' , () =>
    {
        expect( renderToStaticMarkup( <SearchResults id="list" items={ [] } label="Pages" /> ) ).toBe( '' ) ;
    } ) ;
} ) ;
