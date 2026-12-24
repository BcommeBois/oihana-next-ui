import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import barcode from '../../../src/@locale/components/barcode' ;

import BarcodeScanner    from '../../../src/components/barcodes/BarcodeScanner' ;
import PhotoReadingPanel from '../../../src/components/barcodes/PhotoReadingPanel' ;

import { PHOTO_CHOICE , PHOTO_NONE , PHOTO_READING } from '../../../src/components/barcodes/scannerStatus' ;

import { withLocale } from '../../support/locale' ;

const render = element => renderToStaticMarkup( withLocale( { components : { barcode : barcode.fr } } , element ) ) ;

const CODES =
[
    { elements : [ { ai : '10' , data : 'LOT-42' } ] , format : 'code_128' , value : '10LOT-42' } ,
    { elements : null , format : 'ean_13' , value : '4006381333931' } ,
] ;

describe( 'BarcodeScanner' , () =>
{
    test( 'offers a photo only when asked, and only while it is on' , () =>
    {
        expect( render( <BarcodeScanner /> ) ).not.toContain( 'type="file"' ) ;
        expect( render( <BarcodeScanner photo /> ) ).toContain( 'Lire une photo' ) ;
        expect( render( <BarcodeScanner active={ false } photo /> ) ).not.toContain( 'Lire une photo' ) ;
        expect( renderToStaticMarkup( <BarcodeScanner photo /> ) ).toContain( 'Read a photo' ) ;
    } ) ;
} ) ;

describe( 'PhotoReadingPanel' , () =>
{
    const labels = barcode.fr.scanner.photo ;

    const panel = props => render( <PhotoReadingPanel labels={ labels } { ...props } /> ) ;

    test( 'the codes to choose from, a GS1 one as on its label' , () =>
    {
        const html = panel( { codes : CODES , status : PHOTO_CHOICE } ) ;

        expect( html ).toContain( labels.several ) ;
        expect( html ).toContain( '(10)LOT-42' ) ;
        expect( html ).toContain( '4006381333931' ) ;
        expect( html ).not.toContain( labels.small ) ;
    } ) ;

    test( 'a code of a small image is to be checked' , () =>
    {
        const html = panel( { codes : [ CODES[ 1 ] ] , small : true , status : PHOTO_CHOICE } ) ;

        expect( html ).toContain( labels.check ) ;
        expect( html ).toContain( labels.small ) ;
    } ) ;

    test( 'why there is none, and the way out' , () =>
    {
        expect( panel( { status : PHOTO_NONE } ) ).toContain( labels.none ) ;
        expect( panel( { status : 'unreadable' } ) ).toContain( labels.unreadable ) ;
        expect( panel( { noEngine : 'Pas de moteur' , status : 'noEngine' } ) ).toContain( 'Pas de moteur' ) ;

        const reading = panel( { status : PHOTO_READING } ) ;

        expect( reading ).toContain( labels.reading ) ;
        expect( reading ).toContain( labels.back ) ;
        expect( reading ).not.toContain( labels.another ) ;
    } ) ;
} ) ;
