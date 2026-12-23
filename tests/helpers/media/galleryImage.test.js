import { describe , expect , test } from 'bun:test' ;

import galleryImage from '../../../src/helpers/media/galleryImage' ;

const COPIES = [ { src : '/a-1600.jpg' , width : 1600 } , { src : '/a 200.jpg' , width : 200 } ] ;

const SET = '/a-1600.jpg 1600w, /a%20200.jpg 200w' ;

describe( 'galleryImage' , () =>
{
    test( 'an image with its copies : the browser picks, large and small' , () =>
    {
        const image = { src : '/a-1600.jpg' , srcSet : SET } ;

        expect( galleryImage( { copies : COPIES , src : '/a-1600.jpg' } ) ).toEqual( { large : image , small : image } ) ;
    } ) ;

    test( 'the original was asked for : only the thumbnail takes a copy' , () =>
    {
        expect( galleryImage( { copies : COPIES , src : '/a.jpg' } ) ).toEqual( { large : { src : '/a.jpg' , srcSet : undefined } , small : { src : '/a.jpg' , srcSet : SET } } ) ;
    } ) ;

    test( 'copies whose width is not known : the last one is the thumbnail' , () =>
    {
        expect( galleryImage( { copies : [ { src : '/b.jpg' } , { src : '/s.jpg' } ] , src : '/b.jpg' } ) ).toEqual( { large : { src : '/b.jpg' , srcSet : undefined } , small : { src : '/s.jpg' , srcSet : undefined } } ) ;
    } ) ;

    test( 'a `srcSet` given comes first' , () =>
    {
        expect( galleryImage( { copies : COPIES , src : '/a.jpg' , srcSet : '/x.jpg 1x' } ).large.srcSet ).toBe( '/x.jpg 1x' ) ;
    } ) ;

    test( 'a video has its poster, and what has no image has none' , () =>
    {
        expect( galleryImage( { poster : '/p.jpg' , src : '/a.mp4' } ).large.src ).toBe( '/p.jpg' ) ;
        expect( galleryImage( { src : '/a.mp4' } ) ).toBeNull() ;
        expect( galleryImage( { src : '/a.pdf' } ) ).toBeNull() ;
        expect( galleryImage( undefined ) ).toBeNull() ;
    } ) ;
} ) ;
