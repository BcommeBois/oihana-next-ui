import annotationShapes , { ANNOTATION_TYPES , boxOf , inDrawingOrder } from './annotationShapes' ;

/** The weight of the texts, on the screen and in the file. @type {number} */
export const TEXT_WEIGHT = 700 ;

/** @type {string} */
export const TEXT_FAMILY = 'system-ui, sans-serif' ;

/**
 * The `font` of a text, for a canvas.
 *
 * @param {number} height - In pixels.
 * @param {string} [family]
 * @returns {string}
 */
export const textFont = ( height , family = TEXT_FAMILY ) => `${ TEXT_WEIGHT } ${ height }px ${ family }` ;

const drawText = ( context , { centered , fill , height , outline , outlineWidth , text , x , y } , family ) =>
{
    context.font = textFont( height , family ) ;

    context.textAlign = centered ? 'center' : 'left' ;

    if ( outline )
    {
        context.strokeStyle = outline ;
        context.lineWidth   = outlineWidth * 2 ;
        context.strokeText( text , x , y ) ;
    }

    context.fillStyle = fill ;
    context.fillText( text , x , y ) ;
} ;

const drawPath = ( context , { alpha = 1 , d , fill , line , lineWidth = 0 , outline , outlineWidth } ) =>
{
    const path = new Path2D( d ) ;

    context.globalAlpha = alpha ;

    if ( outline )
    {
        context.strokeStyle = outline ;
        context.lineWidth   = lineWidth + outlineWidth * 2 ;
        context.stroke( path ) ;
    }

    if ( fill )
    {
        context.fillStyle = fill ;
        context.fill( path ) ;
    }

    if ( line )
    {
        context.strokeStyle = line ;
        context.lineWidth   = lineWidth ;
        context.stroke( path ) ;
    }

    context.globalAlpha = 1 ;
} ;

/**
 * 🔑 Under what hides, every pixel of the canvas it touches is painted over : in a smaller
 * file, a half covered one would let a part of the image through.
 */
const coverPixels = ( context , annotation , fill ) =>
{
    const { a , b , c , d , e , f } = context.getTransform() ;

    const { height , width , x , y } = boxOf( annotation ) ;

    const corners = [ [ x , y ] , [ x + width , y ] , [ x , y + height ] , [ x + width , y + height ] ] ;

    const across = corners.map( ( [ h , v ] ) => a * h + c * v + e ) ;
    const down   = corners.map( ( [ h , v ] ) => b * h + d * v + f ) ;

    // The shrinking mixes neighbours : one pixel more around.
    const more = Math.abs( a * d - b * c ) < 0.999 ? 1 : 0 ;

    const left = Math.floor( Math.min( ...across ) + 1e-6 ) - more ;
    const top  = Math.floor( Math.min( ...down )   + 1e-6 ) - more ;

    context.save() ;
    context.setTransform( 1 , 0 , 0 , 1 , 0 , 0 ) ;
    context.fillStyle = fill ;
    context.fillRect( left , top , Math.ceil( Math.max( ...across ) - 1e-6 ) + more - left , Math.ceil( Math.max( ...down ) - 1e-6 ) + more - top ) ;
    context.restore() ;
} ;

/**
 * Draws annotations over what a canvas holds, in the pixels of the image.
 *
 * @module helpers/images/annotations/drawAnnotations
 *
 * @param {CanvasRenderingContext2D} context
 * @param {Object[]} annotations
 * @param {Object} [options]
 * @param {string} [options.fontFamily] - The font of the texts, already loaded by the page.
 */
const drawAnnotations = ( context , annotations , { fontFamily } = {} ) =>
{
    context.save() ;

    context.direction = 'ltr' ;
    context.lineCap   = 'round' ;
    context.lineJoin  = 'round' ;

    for ( const annotation of inDrawingOrder( annotations ) )
    {
        const shapes = annotationShapes( annotation ) ;

        if ( annotation.type === ANNOTATION_TYPES.HIDE )
        {
            coverPixels( context , annotation , shapes[ 0 ].fill ) ;
        }

        for ( const shape of shapes )
        {
            if ( shape.text === undefined )
            {
                drawPath( context , shape ) ;
            }
            else
            {
                drawText( context , shape , fontFamily ) ;
            }
        }
    }

    context.restore() ;
} ;

export default drawAnnotations ;
