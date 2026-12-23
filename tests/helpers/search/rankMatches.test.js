import { describe , expect , test } from 'bun:test' ;

import rankMatches   from '../../../src/helpers/search/rankMatches' ;
import toSearchWords from '../../../src/helpers/search/toSearchWords' ;

const PAGES =
[
    { label : 'Tableaux de bord' , parents : [ 'Scénarios' ] } ,
    { label : 'Photo'            , parents : [ 'Composants' , 'Médias' ] , keywords : 'webcam caméra' } ,
    { label : 'Table'            , parents : [ 'Mise en page' ] } ,
    { label : 'Fil d’Ariane'     , parents : [ 'Navigation' ] } ,
    { label : 'Radial Progress'  , parents : [ 'Feedback' ] } ,
    { label : 'Progress'         , parents : [ 'Feedback' ] , keywords : [ 'barre' , 'avancement' ] } ,
] ;

const search = query => rankMatches( PAGES , query ).map( ( { label } ) => label ) ;

describe( 'toSearchWords' , () =>
{
    test( 'no accent, no capital, cut at what is not a letter nor a digit' , () =>
    {
        expect( toSearchWords( 'Fil d’Ariane' ) ).toEqual( [ 'fil' , 'd' , 'ariane' ] ) ;
        expect( toSearchWords( [ 'QR & codes-barres' , 'EAN 13' ] ) ).toEqual( [ 'qr' , 'codes' , 'barres' , 'ean' , '13' ] ) ;
        expect( toSearchWords( undefined ) ).toEqual( [] ) ;
        expect( toSearchWords( ' — ' ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'rankMatches' , () =>
{
    test( 'accents, capitals and the shape of the apostrophe do not count' , () =>
    {
        expect( search( 'CAMERA' ) ).toEqual( [ 'Photo' ] ) ;
        expect( search( "fil d'ariane" ) ).toEqual( [ 'Fil d’Ariane' ] ) ;
    } ) ;

    test( 'every word has to be found, in any order' , () =>
    {
        expect( search( 'photo medias' ) ).toEqual( [ 'Photo' ] ) ;
        expect( search( 'medias photo' ) ).toEqual( [ 'Photo' ] ) ;
        expect( search( 'photo feedback' ) ).toEqual( [] ) ;
    } ) ;

    test( 'the label itself, then what starts with it, then the rest' , () =>
    {
        expect( search( 'table' ) ).toEqual( [ 'Table' , 'Tableaux de bord' ] ) ;
        expect( search( 'progress' ) ).toEqual( [ 'Progress' , 'Radial Progress' ] ) ;
        expect( search( 'hoto' ) ).toEqual( [ 'Photo' ] ) ;
        expect( search( 'avanc' ) ).toEqual( [ 'Progress' ] ) ;
    } ) ;

    test( 'a group gives what it holds, in the order of the menu' , () =>
    {
        expect( search( 'feedback' ) ).toEqual( [ 'Radial Progress' , 'Progress' ] ) ;
    } ) ;

    test( 'a blank search gives everything, a search without a word nothing' , () =>
    {
        expect( rankMatches( PAGES , '  ' ) ).toBe( PAGES ) ;
        expect( search( '&' ) ).toEqual( [] ) ;
        expect( rankMatches( undefined , 'photo' ) ).toEqual( [] ) ;
    } ) ;
} ) ;
