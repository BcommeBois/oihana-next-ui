import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Logo        from '../../src/components/Logo' ;
import ThemedImage from '../../src/components/images/ThemedImage' ;

const SIZE = { height : 40 , width : 40 } ;

/** For each image, whether it waits to be on show before it is fetched. */
const lazy = element => ( renderToStaticMarkup( element ).match( /<img[^>]*>/g ) ?? [] ).map( tag => tag.includes( 'loading="lazy"' ) ) ;

describe( 'the preload of ThemedImage' , () =>
{
    test( 'reaches an image alone, when it is asked for' , () =>
    {
        expect( lazy( <ThemedImage { ...SIZE } src="/a.svg" /> ) ).toEqual( [ true ] ) ;
        expect( lazy( <ThemedImage { ...SIZE } preload src="/a.svg" /> ) ).toEqual( [ false ] ) ;
    } ) ;

    test( 'is ignored beside a dark image, which would be fetched for nothing' , () =>
    {
        expect( lazy( <ThemedImage { ...SIZE } dark="/b.svg" preload src="/a.svg" /> ) ).toEqual( [ true , true ] ) ;
    } ) ;

    test( 'is on by default for a logo' , () =>
    {
        expect( lazy( <Logo { ...SIZE } src="/a.svg" /> ) ).toEqual( [ false ] ) ;
        expect( lazy( <Logo { ...SIZE } preload={ false } src="/a.svg" /> ) ).toEqual( [ true ] ) ;
        expect( lazy( <Logo { ...SIZE } dark="/b.svg" src="/a.svg" /> ) ).toEqual( [ true , true ] ) ;
    } ) ;
} ) ;
