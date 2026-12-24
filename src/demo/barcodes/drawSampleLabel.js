import barcodeToPng  from '@/helpers/barcodes/barcodeToPng' ;
import encodeBarcode from '@/helpers/barcodes/encodeBarcode' ;
import encodeQRCode  from '@/helpers/barcodes/encodeQRCode' ;
import layoutBarcode from '@/helpers/barcodes/layoutBarcode' ;
import matrixToPng   from '@/helpers/barcodes/matrixToPng' ;

import decodeImage  from '@/helpers/images/decodeImage' ;
import encodeCanvas from '@/helpers/images/encodeCanvas' ;

const PHOTO = { height : 1500 , width : 2000 } ;
const LABEL = { height : 900 , width : 1400 } ;

const TABLE = '#8a7f70' ;
const PAPER = '#ffffff' ;

const JPEG = 'image/jpeg' ;

/** Where each code is on the label, from its centre. */
const codes = () =>
[
    { height : 330 , image : barcodeToPng( layoutBarcode( encodeBarcode( '400638133393' , { format : 'ean_13' } ) ) , { scale : 6 } ) , x : -640 , y : -400 } ,
    { height : 330 , image : barcodeToPng( layoutBarcode( encodeBarcode( '(01)09501101530003(10)LOT-42' , { format : 'gs1_128' } ) ) , { scale : 5 } ) , x : -640 , y : 40 } ,
    { height : 380 , image : matrixToPng( encodeQRCode( 'https://example.com/r/42' ) , { scale : 14 } ) , x : 270 , y : -410 } ,
] ;

/**
 * A photo of a label with three codes on a table, drawn by the library.
 *
 * @param {number} [angle=0] - How the label lies, in degrees.
 * @returns {Promise<Blob>}
 */
const drawSampleLabel = async ( angle = 0 ) =>
{
    const canvas = Object.assign( document.createElement( 'canvas' ) , PHOTO ) ;

    const context = canvas.getContext( '2d' ) ;

    context.fillStyle = TABLE ;
    context.fillRect( 0 , 0 , PHOTO.width , PHOTO.height ) ;

    context.translate( PHOTO.width / 2 , PHOTO.height / 2 ) ;
    context.rotate( angle * Math.PI / 180 ) ;

    context.fillStyle = PAPER ;
    context.fillRect( -LABEL.width / 2 , -LABEL.height / 2 , LABEL.width , LABEL.height ) ;

    for ( const { height , image , x , y } of codes() )
    {
        const { height : natural , release , source , width } = await decodeImage( await image ) ;

        context.drawImage( source , x , y , width * height / natural , height ) ;
        release() ;
    }

    return encodeCanvas( canvas , JPEG , 0.9 ) ;
} ;

export default drawSampleLabel ;
