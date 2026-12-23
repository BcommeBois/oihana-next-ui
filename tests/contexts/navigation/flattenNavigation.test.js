import { describe , expect , test } from 'bun:test' ;

import flattenNavigation from '../../../src/contexts/navigation/helpers/flattenNavigation' ;
import mapI18nItem       from '../../../src/contexts/navigation/helpers/mapI18nItem' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '../../../src/contexts/navigation/types' ;

import locales    from '../../../src/@locale/navigation' ;
import navigation from '../../../src/@configs/navigation' ;

const MENU =
[
    { id : 'home' , type : LINK , label : 'Home' , path : '/' } ,
    { type : DIVIDER } ,
    { type : TITLE , label : 'Work' } ,
    {
        id    : 'components' ,
        type  : COLLAPSE ,
        label : 'Components' ,
        items :
        [
            { type : COLLAPSE , label : 'Media' , items : [ { id : 'photo' , type : LINK , keywords : 'webcam' , label : 'Photo' , path : '/photo' } ] } ,
            { type : COLLAPSE , label : 'Empty' , items : [] } ,
            { type : LINK , label : 'Nowhere' } ,
        ] ,
    } ,
] ;

describe( 'flattenNavigation' , () =>
{
    test( 'the pages alone, each with the groups above it' , () =>
    {
        expect( flattenNavigation( MENU ) ).toEqual
        ([
            { Icon : undefined , id : 'home'  , keywords : undefined , label : 'Home'  , parents : []                         , path : '/'      } ,
            { Icon : undefined , id : 'photo' , keywords : 'webcam'  , label : 'Photo' , parents : [ 'Components' , 'Media' ] , path : '/photo' } ,
        ]) ;
    } ) ;

    test( 'the same page twice under one name is kept once' , () =>
    {
        const page = { type : LINK , label : 'Photo' , path : '/photo' } ;

        expect( flattenNavigation( [ page , page , { ...page , label : 'Camera' } ] ).map( ( { label } ) => label ) ).toEqual( [ 'Photo' , 'Camera' ] ) ;
    } ) ;

    test( 'no menu yet' , () =>
    {
        expect( flattenNavigation( null ) ).toEqual( [] ) ;
        expect( flattenNavigation( undefined ) ).toEqual( [] ) ;
    } ) ;
} ) ;

describe( 'mapI18nItem' , () =>
{
    test( 'the keywords of the language win over those of the item' , () =>
    {
        const item = { id : 'photo' , keywords : 'webcam' , type : LINK } ;

        expect( mapI18nItem( item , { keywords : { photo : 'caméra' } } ).keywords ).toBe( 'caméra' ) ;
        expect( mapI18nItem( item , {} ).keywords ).toBe( 'webcam' ) ;
    } ) ;

    test( 'the menu of the showcase : no keywords for a page that is not there' , () =>
    {
        for ( const locale of Object.values( locales ) )
        {
            const ids = new Set( flattenNavigation( navigation.map( item => mapI18nItem( item , locale ) ) ).map( ( { id } ) => id ) ) ;

            expect( Object.keys( locale.keywords ).filter( id => !ids.has( id ) ) ).toEqual( [] ) ;
        }
    } ) ;
} ) ;
