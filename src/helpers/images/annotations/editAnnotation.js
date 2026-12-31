import { ANNOTATION_TYPES , LINE_HEIGHT , TEXT_RATIO , boxOf } from './annotationShapes' ;

/** The least height of a text, in pixels of the image. @type {number} */
const LEAST_TEXT = 6 ;

/** With Shift, an arrow or a line turns by an eighth of a turn. @type {number} */
const EIGHTH = Math.PI / 4 ;

const clamp = ( value , least , most ) => Math.min( most , Math.max( least , value ) ) ;

/** The part of a length, from 0 to 1, that holds between 0 and `most`. */
const roomFor = ( from , length , most ) => length === 0 ? 1 : clamp( ( length < 0 ? -from : most - from ) / length , 0 , 1 ) ;

/** Without a canvas to measure : about the width of a letter. */
const guessWidth = ( line , height ) => line.length * height * 0.6 ;

/**
 * The box around an annotation, in pixels of the image.
 *
 * @param {Object} annotation
 * @param {( line : string , height : number ) => number} [measure] - The width of a line of text.
 * @returns {{ height : number , width : number , x : number , y : number }}
 */
export const boundsOf = ( annotation , measure = guessWidth ) =>
{
    if ( annotation.type !== ANNOTATION_TYPES.TEXT )
    {
        return boxOf( annotation ) ;
    }

    const height = annotation.size * TEXT_RATIO ;
    const lines  = annotation.text.split( '\n' ) ;

    return {
        height : lines.length * height * LINE_HEIGHT ,
        width  : Math.max( height * 0.6 , ...lines.map( line => measure( line , height ) ) ) ,
        x      : annotation.x ,
        y      : annotation.y ,
    } ;
} ;

/**
 * Moves an annotation. Its middle stays in the image, so that it can always be caught.
 *
 * @param {Object} annotation
 * @param {{ dx? : number , dy? : number }} by
 * @param {{ height : number , width : number }} image
 * @param {Function} [measure]
 * @returns {Object}
 */
export const moveAnnotation = ( annotation , { dx = 0 , dy = 0 } , image , measure ) =>
{
    const { height , width , x , y } = boundsOf( annotation , measure ) ;

    const middle = { x : x + width / 2 , y : y + height / 2 } ;

    const right = clamp( middle.x + dx , 0 , image.width  ) - middle.x ;
    const down  = clamp( middle.y + dy , 0 , image.height ) - middle.y ;

    return annotation.type === ANNOTATION_TYPES.TEXT
        ? { ...annotation , x : annotation.x + right , y : annotation.y + down }
        : { ...annotation , x1 : annotation.x1 + right , x2 : annotation.x2 + right , y1 : annotation.y1 + down , y2 : annotation.y2 + down } ;
} ;

/** Drawn from one end to the other, not in a box. */
const hasEnds = ( { type } ) => type === ANNOTATION_TYPES.ARROW || type === ANNOTATION_TYPES.LINE ;

const ENDS    = { end : [ 'x2' , 'y2' ] , start : [ 'x1' , 'y1' ] } ;
const CORNERS = { bottomLeft : [ 'x1' , 'y2' ] , bottomRight : [ 'x2' , 'y2' ] , topLeft : [ 'x1' , 'y1' ] , topRight : [ 'x2' , 'y1' ] } ;

const OPPOSITE = { x1 : 'x2' , x2 : 'x1' , y1 : 'y2' , y2 : 'y1' } ;

/**
 * The points an annotation is pulled by.
 *
 * @param {Object} annotation
 * @param {Function} [measure]
 * @returns {Array<{ name : string , x : number , y : number }>}
 */
export const gripsOf = ( annotation , measure ) =>
{
    if ( annotation.type === ANNOTATION_TYPES.TEXT )
    {
        const { height , width , x , y } = boundsOf( annotation , measure ) ;
        return [ { name : 'size' , x : x + width , y : y + height } ] ;
    }

    return Object.entries( hasEnds( annotation ) ? ENDS : CORNERS ).map( ( [ name , [ x , y ] ] ) => ( { name , x : annotation[ x ] , y : annotation[ y ] } ) ) ;
} ;

/**
 * The point that follows the pointer while an annotation is drawn.
 *
 * @param {Object} annotation
 * @returns {string}
 */
export const drawingGripOf = annotation => ( hasEnds( annotation ) ? 'end' : 'bottomRight' ) ;

/**
 * Pulls a point of an annotation to a place, held in the image. A text gets larger or
 * smaller ; anything else follows.
 *
 * @param {Object} annotation
 * @param {string} name - One of `gripsOf`.
 * @param {{ x : number , y : number }} point
 * @param {{ height : number , width : number }} image
 * @param {Object} [options]
 * @param {Function} [options.measure]
 * @param {boolean} [options.regular=false] - A square, a circle, or an arrow at an eighth of a turn.
 * @returns {Object}
 */
export const pullAnnotation = ( annotation , name , point , image , { measure , regular = false } = {} ) =>
{
    if ( annotation.type === ANNOTATION_TYPES.TEXT )
    {
        const { height , width , x , y } = boundsOf( annotation , measure ) ;

        // How far the point went along the diagonal.
        const ratio = ( ( point.x - x ) * width + ( point.y - y ) * height ) / ( width * width + height * height ) ;

        return { ...annotation , size : clamp( annotation.size * ratio , LEAST_TEXT / TEXT_RATIO , image.height / TEXT_RATIO ) } ;
    }

    const [ h , v ] = ( hasEnds( annotation ) ? ENDS : CORNERS )[ name ] ;

    let x = clamp( point.x , 0 , image.width  ) ;
    let y = clamp( point.y , 0 , image.height ) ;

    if ( regular )
    {
        const from = { x : annotation[ OPPOSITE[ h ] ] , y : annotation[ OPPOSITE[ v ] ] } ;

        const dx = x - from.x ;
        const dy = y - from.y ;

        let right ;
        let down ;

        if ( hasEnds( annotation ) )
        {
            const angle  = Math.round( Math.atan2( dy , dx ) / EIGHTH ) * EIGHTH ;
            const length = Math.hypot( dx , dy ) ;

            right = Math.cos( angle ) * length ;
            down  = Math.sin( angle ) * length ;
        }
        else
        {
            const side = Math.max( Math.abs( dx ) , Math.abs( dy ) ) ;

            right = dx < 0 ? -side : side ;
            down  = dy < 0 ? -side : side ;
        }

        // Shortened at the edge of the image, not bent.
        const part = Math.min( roomFor( from.x , right , image.width ) , roomFor( from.y , down , image.height ) ) ;

        x = from.x + right * part ;
        y = from.y + down  * part ;
    }

    return { ...annotation , [ h ] : x , [ v ] : y } ;
} ;

/**
 * A text moved so that all of it is in the image, when it can be : what is out of it is
 * not in the file.
 *
 * @param {Object} annotation
 * @param {{ height : number , width : number }} image
 * @param {Function} [measure]
 * @returns {Object}
 */
export const holdText = ( annotation , image , measure ) =>
{
    const { height , width , x , y } = boundsOf( annotation , measure ) ;

    // Not against the edge : its outline has to hold too.
    const edge = annotation.size / 2 ;

    return { ...annotation , x : Math.max( edge , Math.min( x , image.width - width - edge ) ) , y : Math.max( 0 , Math.min( y , image.height - height ) ) } ;
} ;

/**
 * An annotation once it is let go : the first corner of a box is its top left one again.
 *
 * @param {Object} annotation
 * @returns {Object}
 */
export const settleAnnotation = annotation =>
{
    if ( hasEnds( annotation ) || annotation.type === ANNOTATION_TYPES.TEXT )
    {
        return annotation ;
    }

    const { height , width , x , y } = boxOf( annotation ) ;

    return { ...annotation , x1 : x , x2 : x + width , y1 : y , y2 : y + height } ;
} ;
