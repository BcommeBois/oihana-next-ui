import { describe , expect , test } from 'bun:test' ;

import mediaRows from '../../../src/helpers/media/mediaRows' ;

const photo =
{
    camera          : 'Leica Q3' ,
    contentLocation : { latitude : 48.858372 , longitude : 2.294481 } ,
    dateCreated     : '2026-05-31' ,
    height          : 3000 ,
    keywords        : [ 'front' , 'stone' ] ,
    size            : 482113 ,
    type            : 'image/jpeg' ,
    width           : 4000 ,
} ;

const keysOf = rows => rows.map( ( { key } ) => key ) ;

const readRow = ( rows , key ) => rows.find( row => row.key === key )?.value ;

describe( 'mediaRows' , () =>
{
    test( 'what is known of an image, and a position only when asked for' , () =>
    {
        const rows = mediaRows( photo , { locale : 'en-US' } ) ;

        expect( keysOf( rows ) ).toEqual( [ 'keywords' , 'type' , 'dimensions' , 'size' , 'dateCreated' , 'camera' ] ) ;
        expect( readRow( rows , 'dimensions' ) ).toBe( '4000 × 3000' ) ;
        expect( readRow( rows , 'dateCreated' ) ).toBe( 'May 31, 2026' ) ;
        expect( readRow( rows , 'keywords' ) ).toBe( 'front, stone' ) ;

        expect( mediaRows( photo , { fields : [ 'contentLocation' ] } ) ).toEqual( [ { key : 'contentLocation' , label : 'Position' , value : '48.85837, 2.29448' } ] ) ;
    } ) ;

    test( 'the fields and the names the host chooses, in its order, its own among them' , () =>
    {
        const rows = mediaRows( { ...photo , record : { license : 'CC-BY' } } ,
        {
            fields : [ 'size' , { key : 'license' , label : 'Licence' , value : ( { record } ) => record.license } , 'type' ] ,
            labels : { type : 'Format' } ,
            locale : 'fr-FR' ,
        } ) ;

        expect( keysOf( rows ) ).toEqual( [ 'size' , 'license' , 'type' ] ) ;
        expect( readRow( rows , 'license' ) ).toBe( 'CC-BY' ) ;
        expect( rows[ 2 ].label ).toBe( 'Format' ) ;
    } ) ;

    test( 'the duration of a film, a day with its hour through the function given' , () =>
    {
        const rows = mediaRows( { created : '2026-12-23T08:42:00Z' , duration : 93 , type : 'video/mp4' } , { formatDate : ( value , { pattern } ) => `${ pattern } ${ value }` } ) ;

        expect( readRow( rows , 'duration' ) ).toBe( '1:33' ) ;
        expect( readRow( rows , 'created' ) ).toBe( 'LLL 2026-12-23T08:42:00Z' ) ;
    } ) ;

    test( 'the pages of a PDF, and none for a count that is not known' , () =>
    {
        const pdf = { pages : 1200 , size : 1024 , type : 'application/pdf' } ;

        expect( keysOf( mediaRows( pdf ) ) ).toEqual( [ 'type' , 'pages' , 'size' ] ) ;
        expect( readRow( mediaRows( pdf , { locale : 'en-US' } ) , 'pages' ) ).toBe( '1,200' ) ;

        for ( const pages of [ undefined , null , 0 , NaN ] )
        {
            expect( keysOf( mediaRows( { ...pdf , pages } ) ) ).toEqual( [ 'type' , 'size' ] ) ;
        }
    } ) ;

    test( 'nothing known, no row' , () =>
    {
        expect( mediaRows( null ) ).toEqual( [] ) ;
        expect( mediaRows( { created : 'soon' , duration : null , height : 0 , keywords : [] , width : 10 } ) ).toEqual( [] ) ;
    } ) ;
} ) ;
