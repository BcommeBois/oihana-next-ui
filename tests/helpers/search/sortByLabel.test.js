import { describe , expect , test } from 'bun:test' ;

import rankMatches from '../../../src/helpers/search/rankMatches' ;
import sortByLabel from '../../../src/helpers/search/sortByLabel' ;

const labels = entries => entries.map( ( { label } ) => label ) ;

const of = ( ...names ) => names.map( label => ( { label } ) ) ;

describe( 'sortByLabel' , () =>
{
    test( 'accents, capitals and numbers in their place' , () =>
    {
        expect( labels( sortByLabel( of( 'Zoom' , 'Écran' , 'Lot 10' , 'dock' , 'Lot 2' , 'Boutons' ) , 'fr' ) ) )
            .toEqual( [ 'Boutons' , 'dock' , 'Écran' , 'Lot 2' , 'Lot 10' , 'Zoom' ] ) ;
    } ) ;

    test( 'the list given is left as it was, the same label keeps its order' , () =>
    {
        const list = [ { id : 1 , label : 'B' } , { id : 2 , label : 'A' } , { id : 3 , label : 'A' } ] ;

        expect( sortByLabel( list , 'en' ).map( ( { id } ) => id ) ).toEqual( [ 2 , 3 , 1 ] ) ;
        expect( list[ 0 ].id ).toBe( 1 ) ;
        expect( sortByLabel() ).toEqual( [] ) ;
    } ) ;

    test( 'the best match stays first, the alphabet settles the rest' , () =>
    {
        const list = [ { label : 'Photo viewer' } , { keywords : 'photo' , label : 'Album' } , { label : 'Photo editor' } , { label : 'Photo' } ] ;

        expect( labels( rankMatches( sortByLabel( list , 'en' ) , 'photo' ) ) ).toEqual( [ 'Photo' , 'Photo editor' , 'Photo viewer' , 'Album' ] ) ;
    } ) ;
} ) ;
