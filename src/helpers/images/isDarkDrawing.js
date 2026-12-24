import isDark from './isDark' ;

/**
 * The side of the copy its light is measured on, in pixels.
 * @type {number}
 */
const SAMPLE = 32 ;

/**
 * Whether what a canvas, an image or a video shows is almost black.
 *
 * @module helpers/images/isDarkDrawing
 *
 * @param {CanvasImageSource} source - One this page may read : not from another site without its accord (CORS).
 * @returns {boolean}
 *
 * @example
 * ```js
 * isDarkDrawing( videoRef.current ) ;
 * ```
 */
const isDarkDrawing = source =>
{
    const canvas  = Object.assign( document.createElement( 'canvas' ) , { height : SAMPLE , width : SAMPLE } ) ;
    const context = canvas.getContext( '2d' , { willReadFrequently : true } ) ;

    context.drawImage( source , 0 , 0 , SAMPLE , SAMPLE ) ;

    return isDark( context.getImageData( 0 , 0 , SAMPLE , SAMPLE ).data ) ;
} ;

export default isDarkDrawing ;
