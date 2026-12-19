import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import PageSkin from '../../src/components/backgrounds/PageSkin' ;

const pattern = ( width , height ) => ( { svg : 'url("data:image/svg+xml,x")' , size : { width , height } } ) ;

const FALLBACK = { opacity : { dark : 0.9 , light : 0.7 } , pattern : pattern( 4 , 4 ) } ;

const SKINS =
{
    winter : { drift : 'y' , duration : 45 , opacity : { dark : 0.5 , light : 0.2 } , pattern : pattern( 120 , 80 ) } ,
    still  : { opacity : { light : 0.3 } , pattern : pattern( 10 , 10 ) } ,
} ;

const layers = markup => markup.match( /<div[^>]*>/g ) ?? [] ;

describe( 'PageSkin' , () =>
{
    test( 'draws nothing with neither a season nor a fallback' , () =>
    {
        expect( renderToStaticMarkup( <PageSkin /> ) ).toBe( '' ) ;
        expect( renderToStaticMarkup( <PageSkin season="unknown" skins={ SKINS } /> ) ).toBe( '' ) ;
    } ) ;

    test( 'out of season, the fallback alone, still' , () =>
    {
        const [ layer , ...rest ] = layers( renderToStaticMarkup( <PageSkin fallback={ FALLBACK } skins={ SKINS } /> ) ) ;

        expect( rest ).toHaveLength( 0 ) ;
        expect( layer ).toContain( 'aria-hidden="true"' ) ;
        expect( layer ).toContain( 'class="page-skin"' ) ;
        expect( layer ).not.toContain( 'animation-name' ) ;
        expect( layer ).toContain( '--page-skin-alpha:0.7' ) ;
        expect( layer ).toContain( '--page-skin-alpha-dark:0.9' ) ;
        expect( layer ).toContain( 'mask-size:4px 4px' ) ;
    } ) ;

    test( 'in season, the season’s layer drifting and the fallback beside it' , () =>
    {
        const [ season , fallback , ...rest ] = layers( renderToStaticMarkup( <PageSkin fallback={ FALLBACK } season="winter" skins={ SKINS } /> ) ) ;

        expect( rest ).toHaveLength( 0 ) ;
        expect( season ).toContain( 'class="page-skin page-skin-season page-skin-drift"' ) ;
        expect( season ).toContain( 'animation-name:page-skin-drift-y' ) ;
        expect( season ).toContain( 'animation-duration:45s' ) ;
        expect( season ).toContain( '--page-skin-step-x:120px' ) ;
        expect( season ).toContain( '--page-skin-step-y:80px' ) ;
        expect( fallback ).toContain( 'class="page-skin page-skin-fallback"' ) ;
    } ) ;

    test( 'in season without a fallback, the season’s layer alone, unmarked' , () =>
    {
        const [ season , ...rest ] = layers( renderToStaticMarkup( <PageSkin season="winter" skins={ SKINS } /> ) ) ;

        expect( rest ).toHaveLength( 0 ) ;
        expect( season ).toContain( 'class="page-skin page-skin-drift"' ) ;
    } ) ;

    test( 'a skin without drift stays still' , () =>
    {
        const [ season ] = layers( renderToStaticMarkup( <PageSkin season="still" skins={ SKINS } /> ) ) ;

        expect( season ).toContain( 'class="page-skin"' ) ;
        expect( season ).not.toContain( 'animation' ) ;
    } ) ;
} ) ;
