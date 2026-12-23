import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import searchPalette from '../../../src/@locale/components/searchPalette' ;

import SearchPalette from '../../../src/components/search/SearchPalette' ;
import SearchResults from '../../../src/components/search/SearchResults' ;

import { withLocale } from '../../support/locale' ;

const ACTIONS = { id : 'actions' , items : [ { label : 'Create' , onSelect : () => {} } ] , label : 'Actions' } ;
const EMPTY   = { id : 'cities'  , items : [] , label : 'Cities' } ;
const PAGES   = { id : 'pages'   , items : [ { label : 'Photo' , path : '/photo' } , { label : 'Videos' , path : '/videos' } ] , label : 'Pages' } ;

const render = ( props , bundle = {} ) => renderToStaticMarkup( withLocale( bundle , <SearchPalette onQueryChange={ () => {} } query="" { ...props } /> ) ) ;

describe( 'SearchResults, in groups' , () =>
{
    const html = renderToStaticMarkup( <SearchResults activeIndex={ 1 } groups={ [ ACTIONS , EMPTY , PAGES ] } id="list" label="Results" /> ) ;

    test( 'are counted as one list' , () =>
    {
        expect( html ).toMatch( /<button [^>]*id="list-result-0"/ ) ;
        expect( html ).toMatch( /<a [^>]*aria-selected="true"[^>]*id="list-result-1"/ ) ;
        expect( html ).toMatch( /<a [^>]*id="list-result-2"/ ) ;
    } ) ;

    test( 'each group has its title, an empty one is not drawn' , () =>
    {
        expect( html.match( /role="group"/g ) ).toHaveLength( 2 ) ;
        expect( html ).toMatch( /aria-labelledby="list-group-pages"/ ) ;
        expect( html ).toMatch( /id="list-group-pages">Pages</ ) ;
        expect( html ).not.toContain( 'Cities' ) ;
    } ) ;
} ) ;

describe( 'SearchPalette' , () =>
{
    test( 'a dialog with a name, a field and what is offered' , () =>
    {
        const html = render( { groups : [ ACTIONS , PAGES ] } ) ;

        expect( html ).toMatch( /<dialog[^>]*aria-label="Search"/ ) ;
        expect( html ).not.toMatch( /<dialog[^>]*aria-labelledby/ ) ;
        expect( html ).toMatch( /<input[^>]*role="combobox"/ ) ;
        expect( html.match( /role="option"/g ) ).toHaveLength( 3 ) ;
        expect( html ).toContain( 'role="status"></p>' ) ;
    } ) ;

    test( 'says how many, and that there is nothing' , () =>
    {
        expect( render( { groups : [ PAGES ] , query : 'o' } ) ).toContain( 'role="status">2 results<' ) ;
        expect( render( { groups : [ EMPTY ] , query : ' zz ' } ) ).toContain( 'role="status">Nothing for “zz”<' ) ;
    } ) ;

    test( 'does not say « nothing » while an answer is on its way' , () =>
    {
        expect( render( { busy : true , groups : [ EMPTY ] , query : 'zz' } ) ).not.toContain( 'Nothing for' ) ;
    } ) ;

    test( 'an action beside the list, not among its options' , () =>
    {
        const action = { label : 'Clear' , onClick : () => {} , title : 'Clear the last pages' } ;

        const html = render( { action , groups : [ PAGES ] } ) ;

        expect( html ).toMatch( /<button[^>]*aria-label="Clear the last pages"[^>]*>Clear</ ) ;
        expect( html.match( /role="option"/g ) ).toHaveLength( 2 ) ;
        expect( html.indexOf( 'Clear the last pages' ) ).toBeGreaterThan( html.lastIndexOf( 'role="option"' ) ) ;
        expect( render( { action , groups : [ EMPTY ] } ) ).not.toContain( 'Clear the last pages' ) ;
    } ) ;

    test( 'its words come from the language' , () =>
    {
        expect( render( {} , { components : { searchPalette : searchPalette.fr } } ) ).toMatch( /<dialog[^>]*aria-label="Rechercher"/ ) ;
        expect( Object.keys( searchPalette.fr ) ).toEqual( Object.keys( searchPalette.en ) ) ;
    } ) ;
} ) ;
