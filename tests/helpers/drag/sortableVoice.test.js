import { describe , expect , test } from 'bun:test' ;

import itemLabel , { MAX_LABEL } from '../../../src/helpers/drag/itemLabel' ;

import { listIndex , listPlaceText , SORTABLE_TEXTS , sortableColumn , sortableSentence , treePlaceText } from '../../../src/helpers/drag/sortableVoice' ;

import sortable from '../../../src/@locale/components/sortable' ;

describe( 'itemLabel' , () =>
{
    test( 'takes getItemLabel, then label, name and title, then the item itself' , () =>
    {
        expect( itemLabel( { label : 'a' , name : 'b' } , { getItemLabel : item => item.name } ) ).toBe( 'b' ) ;
        expect( itemLabel( { label : 'a' , name : 'b' } ) ).toBe( 'a' ) ;
        expect( itemLabel( { name : 'b' , title : 'c' } ) ).toBe( 'b' ) ;
        expect( itemLabel( { label : { fr : 'x' } , title : 'c' } ) ).toBe( 'c' ) ;
        expect( itemLabel( 'plain' ) ).toBe( 'plain' ) ;
        expect( itemLabel( { label : 0 } ) ).toBe( '0' ) ;
    }) ;

    test( 'reads the element when nothing names the item' , () =>
    {
        expect( itemLabel( { id : 1 , label : ' ' } , { getElement : () => ( { innerText : ' Comet \n Daft  Punk ' } ) } ) ).toBe( 'Comet Daft Punk' ) ;
        expect( itemLabel( { id : 1 } , { getElement : () => ( { textContent : 'x'.repeat( 200 ) } ) } ) ).toBe( `${ 'x'.repeat( MAX_LABEL ) }…` ) ;
        expect( itemLabel( undefined , { getElement : () => null } ) ).toBe( '' ) ;
    }) ;
}) ;

describe( 'the sentences' , () =>
{
    const fr = sortable.fr ;

    test( 'a place in a list' , () =>
    {
        expect( sortableSentence( fr , 'picked' , 'Comète' , listPlaceText( fr , { index : 2 , count : 5 } ) ) ).toBe( 'Élément pris : Comète, position 3 sur 5.' ) ;
        expect( listPlaceText( fr , { index : 0 , count : 1 , group : sortableColumn( fr , 1 ) } ) ).toBe( 'colonne 2, position 1 sur 1' ) ;
    }) ;

    test( 'a place in a tree' , () =>
    {
        const nameOf = item => item.id ;

        expect( treePlaceText( fr , { level : 2 , parent : { id : 'src' } , previous : { id : 'index' } } , nameOf ) ).toBe( 'après index, dans src, niveau 2' ) ;
        expect( treePlaceText( fr , { level : 1 , parent : null , previous : null } , nameOf ) ).toBe( 'en premier, à la racine, niveau 1' ) ;
    }) ;

    test( 'a name goes in as it is written' , () =>
        expect( sortableSentence( SORTABLE_TEXTS , 'moved' , '$& {1}' , 'first' ) ).toBe( '$& {1}, first.' ) ) ;

    test( 'every text exists in both languages' , () =>
    {
        for ( const texts of [ sortable.fr , sortable.en ] )
        {
            expect( Object.keys( texts ) ).toEqual( expect.arrayContaining( Object.keys( SORTABLE_TEXTS ) ) ) ;
        }

        expect( sortable.en ).toMatchObject( SORTABLE_TEXTS ) ;
    }) ;
}) ;

describe( 'listIndex' , () =>
{
    const source = { id : 'a' , sortable : { index : 3 , initialIndex : 1 } } ;

    test( 'where the item was, is over, and lands' , () =>
    {
        expect( listIndex( 'picked' , { source } ) ).toBe( 1 ) ;
        expect( listIndex( 'moved' , { source , target : { id : 'b' , sortable : { index : 2 } } } ) ).toBe( 2 ) ;
        expect( listIndex( 'dropped' , { source } ) ).toBe( 3 ) ;
        expect( listIndex( 'cancelled' , { source } ) ).toBe( 1 ) ;
    }) ;

    test( 'nothing over itself, nor over nothing' , () =>
    {
        expect( listIndex( 'moved' , { source , target : source } ) ).toBeNull() ;
        expect( listIndex( 'moved' , { source , target : null } ) ).toBeNull() ;
        expect( listIndex( 'moved' , { source , target : { id : 'zone' } } ) ).toBeNull() ;
    }) ;
}) ;
