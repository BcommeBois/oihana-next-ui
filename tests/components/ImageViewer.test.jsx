import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ImageViewer , { ZOOM_ACTUAL_SIZE } from '../../src/components/images/ImageViewer' ;

import { withLocale } from '../support/locale' ;

const bundle =
{
    components :
    {
        imageViewer :
        {
            counter    : '{0} of {1}' ,
            fullscreen : 'Whole window' ,
            next       : 'Forward' ,
            previous   : 'Back' ,
            zoomIn     : 'Closer' ,
            zoomLevel  : 'Level' ,
        } ,
    } ,
} ;

const items =
[
    { alt : 'First' , src : '/a.jpg' , title : 'A' } ,
    { alt : 'Second' , src : '/b.jpg' , title : 'B' } ,
    { alt : 'Third' , src : '/c.jpg' , title : 'C' } ,
] ;

const render = element => renderToStaticMarkup( withLocale( bundle , element ) ) ;

describe( 'ImageViewer' , () =>
{
    test( 'shows the image asked for, named by its title' , () =>
    {
        const markup = render( <ImageViewer defaultIndex={ 1 } items={ items } /> ) ;

        expect( markup ).toContain( 'src="/b.jpg"' ) ;
        expect( markup ).toContain( 'alt="Second"' ) ;
        expect( markup ).toContain( 'aria-label="B"' ) ;
        expect( markup ).not.toContain( '/a.jpg' ) ;
    } ) ;

    test( 'without `navigation`, neither side buttons nor a counter' , () =>
    {
        const markup = render( <ImageViewer items={ items } /> ) ;

        expect( markup ).not.toContain( 'Forward' ) ;
        expect( markup ).not.toContain( '1 of 3' ) ;
        expect( markup ).toContain( 'Closer' ) ;
        expect( markup ).toContain( 'Whole window' ) ;
    } ) ;

    test( 'with `navigation`, the side buttons and the counter, the first image having no previous' , () =>
    {
        const markup = render( <ImageViewer items={ items } navigation /> ) ;

        expect( markup ).toContain( '1 of 3' ) ;
        expect( markup ).toMatch( /<button[^>]*disabled=""[^>]*aria-label="Back"|<button[^>]*aria-label="Back"[^>]*disabled=""/ ) ;
        expect( markup ).toContain( 'aria-label="Forward"' ) ;
    } ) ;

    test( 'a controlled index is clamped to the list' , () =>
    {
        const markup = render( <ImageViewer index={ 9 } items={ items } navigation /> ) ;

        expect( markup ).toContain( 'src="/c.jpg"' ) ;
        expect( markup ).toContain( '3 of 3' ) ;
    } ) ;

    test( 'each control of the toolbar can be taken away, and the toolbar itself' , () =>
    {
        const bare = render( <ImageViewer items={ items } navigation toolbarProps={ { showCounter : false , showFullscreen : false , showZoom : false } } /> ) ;

        expect( bare ).not.toContain( 'role="toolbar"' ) ;

        const none = render( <ImageViewer items={ items } toolbar={ false } /> ) ;

        expect( none ).not.toContain( 'role="toolbar"' ) ;
    } ) ;

    test( 'a slide drawn by the host replaces the image, and is not zoomed' , () =>
    {
        const markup = render( <ImageViewer items={ items } renderItem={ item => <p>{ `Document ${ item.title }` }</p> } /> ) ;

        expect( markup ).toContain( 'Document A' ) ;
        expect( markup ).not.toContain( '<img' ) ;
        expect( markup ).not.toContain( 'Closer' ) ;
    } ) ;

    test( 'the previous and next buttons go to the toolbar when asked, and stay on the sides without one' , () =>
    {
        const sides   = 'top-1/2 left-2' ;
        const toolbar = render( <ImageViewer items={ items } navigation navigationPosition="toolbar" /> ) ;

        expect( toolbar ).not.toContain( sides ) ;
        expect( toolbar.match( /aria-label="(Back|Forward)"/g ) ).toHaveLength( 2 ) ;
        expect( render( <ImageViewer items={ items } navigation /> ) ).toContain( sides ) ;
        expect( render( <ImageViewer items={ items } navigation navigationPosition="toolbar" toolbar={ false } /> ) ).toContain( sides ) ;

        const both = render( <ImageViewer items={ items } navigation navigationPosition="both" /> ) ;

        expect( both ).toContain( sides ) ;
        expect( both.match( /aria-label="(Back|Forward)"/g ) ).toHaveLength( 4 ) ;
    } ) ;

    test( 'a panel beside the image, a band under it in place of the caption' , () =>
    {
        const files = [ { ...items[ 0 ] , caption : 'At dawn' } ] ;

        const html = render( <ImageViewer aside={ <p>Panel</p> } caption footer={ <p>Band</p> } items={ files } /> ) ;

        expect( html ).toContain( 'Panel' ) ;
        expect( html ).toContain( 'Band' ) ;
        expect( html ).not.toContain( 'At dawn' ) ;
        expect( render( <ImageViewer caption items={ files } /> ) ).toContain( 'At dawn' ) ;
    } ) ;

    test( 'the zoom levels are a list, held within `minZoom` and `maxZoom`, only when asked' , () =>
    {
        expect( render( <ImageViewer items={ items } /> ) ).not.toContain( '<select' ) ;

        const markup = render( <ImageViewer items={ items } maxZoom={ 2 } minZoom={ 0.75 } toolbarProps={ { showZoomLevels : true } } zoomLevels={ [ 0.5 , 0.75 , 1 , 2 , 3 ] } /> ) ;

        expect( markup ).toContain( 'aria-label="Level"' ) ;
        expect( [ ...markup.matchAll( /<option[^>]*value="([^"]+)"/g ) ].map( match => match[ 1 ] ) ).toEqual( [ '0.75' , '1' , '2' ] ) ;
    } ) ;

    test( 'real size is offered only once the image is read' , () =>
    {
        const markup = render( <ImageViewer items={ items } toolbarProps={ { showZoomLevels : true } } zoomLevels={ [ 1 , ZOOM_ACTUAL_SIZE , 2 ] } /> ) ;

        expect( [ ...markup.matchAll( /<option[^>]*value="([^"]+)"/g ) ].map( match => match[ 1 ] ) ).toEqual( [ '1' , '2' ] ) ;
    } ) ;

    test( 'a viewer whose bounds keep `1` out of reach starts within them' , () =>
    {
        const markup = render( <ImageViewer items={ items } minZoom={ 1.5 } toolbarProps={ { showZoomLevels : true } } /> ) ;

        expect( markup ).toMatch( /<option[^>]*value="1.5"[^>]*selected=""/ ) ;
    } ) ;

    test( 'the host’s actions sit in the toolbar' , () =>
    {
        const markup = render( <ImageViewer actions={ <a href="/a.jpg">Get it</a> } items={ items } /> ) ;

        expect( markup ).toContain( 'Get it' ) ;
    } ) ;

    test( 'the caption shows only when asked' , () =>
    {
        const captioned = [ { ...items[ 0 ] , caption : 'At dawn' } ] ;

        expect( render( <ImageViewer items={ captioned } /> ) ).not.toContain( 'At dawn' ) ;
        expect( render( <ImageViewer caption items={ captioned } /> ) ).toContain( 'At dawn' ) ;
    } ) ;
} ) ;
