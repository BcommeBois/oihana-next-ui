import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import mediaViewer from '../../src/@locale/components/mediaViewer' ;

import MediaInfo from '../../src/components/media/MediaInfo' ;

import { withLocale } from '../support/locale' ;

const render = element => renderToStaticMarkup( withLocale( { components : { mediaViewer : mediaViewer.fr } } , element ) ) ;

describe( 'MediaInfo' , () =>
{
    test( 'one row per field known, in the language of the page' , () =>
    {
        const html = render( <MediaInfo item={ { height : 720 , type : 'video/mp4' , width : 1280 } } /> ) ;

        expect( html ).toContain( 'Format' ) ;
        expect( html ).toContain( '1280 × 720' ) ;
        expect( html ).not.toContain( 'Durée' ) ;
    } ) ;

    test( 'nothing known is said, and the host may draw its own' , () =>
    {
        expect( render( <MediaInfo item={ {} } /> ) ).toContain( 'Rien de plus' ) ;
        expect( render( <MediaInfo item={ {} }><b>Mine</b></MediaInfo> ) ).toContain( '<b>Mine</b>' ) ;
    } ) ;
} ) ;
