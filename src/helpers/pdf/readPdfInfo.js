/**
 * What can be known of a PDF before it is sent : how many pages it has, and its
 * first page as an image.
 *
 * It needs `react-pdf`, as `PdfViewer` does. That is why
 * {@link module:helpers/media/readMediaInfo} does not call it by itself : give it
 * in its `pdf` option.
 *
 * @module helpers/pdf/readPdfInfo
 *
 * @param {import('./toPdfSource').PdfSource} source
 * @param {Object} [options]
 * @param {string} [options.name] - The name of the file ; the image has it too.
 * @param {boolean} [options.poster=true] - Draw the first page.
 * @param {number} [options.posterSize=1280] - Its largest width and height, in pixels.
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<{ pages : number , poster : (File|undefined) }>} Rejected for a file that cannot be read, or that asks for a password.
 *
 * @example
 * ```js
 * const { pages , poster } = await readPdfInfo( file ) ;
 * ```
 */

import { loadPdf } from '../../components/documents/engine' ;

import canvasToFile from '../images/canvasToFile' ;

const readPdfInfo = async ( source , { name = source?.name ?? 'document.pdf' , poster = true , posterSize = 1280 , signal } = {} ) =>
{
    const pdf = await loadPdf( source , { signal } ) ;

    try
    {
        const pages = pdf.numPages ;

        if ( !poster )
        {
            return { pages , poster : undefined } ;
        }

        const page = await pdf.getPage( 1 ) ;

        const { height , width } = page.getViewport( { scale : 1 } ) ;

        const viewport = page.getViewport( { scale : posterSize / Math.max( height , width ) } ) ;

        const canvas  = Object.assign( document.createElement( 'canvas' ) , { height : Math.round( viewport.height ) , width : Math.round( viewport.width ) } ) ;
        const context = canvas.getContext( '2d' , { alpha : false } ) ;

        context.fillStyle = '#fff' ;
        context.fillRect( 0 , 0 , canvas.width , canvas.height ) ;

        await page.render( { canvas , canvasContext : context , viewport } ).promise ;

        return { pages , poster : await canvasToFile( canvas , name ) } ;
    }
    finally
    {
        pdf.loadingTask.destroy() ;
    }
} ;

export default readPdfInfo ;
