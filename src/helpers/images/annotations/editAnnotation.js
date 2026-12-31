import { ANNOTATION_TYPES , LINE_HEIGHT , STAMP_LOOKS , STAMP_RADIUS , STAMP_REACH , TEXT_RATIO , boxOf } from './annotationShapes' ;

/** The least height of a text, in pixels of the image. @type {number} */
const LEAST_TEXT = 6 ;

/** The least size of a line drawn by hand, in pixels of the image. @type {number} */
const LEAST_STROKE = 8 ;

/** With Shift, an arrow or a line turns by an eighth of a turn. @type {number} */
const EIGHTH = Math.PI / 4 ;

const tenth = value => Math.round( value * 10 ) / 10 ;

const clamp = ( value , least , most ) => Math.min( most , Math.max( least , value ) ) ;

/** The part of a length, from 0 to 1, that holds between 0 and `most`. */
const roomFor = ( from , length , most ) => length === 0 ? 1 : clamp( ( length < 0 ? -from : most - from ) / length , 0 , 1 ) ;

const isText = ( { type } ) => type === ANNOTATION_TYPES.TEXT ;

const isStamp = ( { type } ) => type === ANNOTATION_TYPES.STAMP ;

/**
 * Whether an annotation is drawn by hand, point after point.
 *
 * @param {Object} annotation
 * @returns {boolean}
 */
export const isStroke = ( { type } ) => type === ANNOTATION_TYPES.MARKER || type === ANNOTATION_TYPES.PEN ;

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
    if ( isStroke( annotation ) )
    {
        const across = annotation.points.map( ( [ x ] ) => x ) ;
        const down   = annotation.points.map( ( [ , y ] ) => y ) ;

        return boxOf( { x1 : Math.min( ...across ) , x2 : Math.max( ...across ) , y1 : Math.min( ...down ) , y2 : Math.max( ...down ) } ) ;
    }

    if ( isStamp( annotation ) )
    {
        const radius = annotation.size * STAMP_RADIUS ;
        return { height : 2 * radius , width : 2 * radius , x : annotation.x - radius , y : annotation.y - radius } ;
    }

    if ( !isText( annotation ) )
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

    if ( isStroke( annotation ) )
    {
        return { ...annotation , points : annotation.points.map( ( [ h , v ] ) => [ h + right , v + down ] ) } ;
    }

    return isText( annotation ) || isStamp( annotation )
        ? { ...annotation , x : annotation.x + right , y : annotation.y + down }
        : { ...annotation , x1 : annotation.x1 + right , x2 : annotation.x2 + right , y1 : annotation.y1 + down , y2 : annotation.y2 + down } ;
} ;

/** Drawn from one end to the other, not in a box. */
const hasEnds = ( { type } ) => type === ANNOTATION_TYPES.ARROW || type === ANNOTATION_TYPES.LINE ;

const ENDS    = { end : [ 'x2' , 'y2' ] , start : [ 'x1' , 'y1' ] } ;
const CORNERS = { bottomLeft : [ 'x1' , 'y2' ] , bottomRight : [ 'x2' , 'y2' ] , topLeft : [ 'x1' , 'y1' ] , topRight : [ 'x2' , 'y1' ] } ;

/** The straight line two points make : Shift, or the keyboard, draws one. */
const straightOf = ( { points : [ [ x1 , y1 ] , [ x2 , y2 ] ] } ) => ( { type : ANNOTATION_TYPES.LINE , x1 , x2 , y1 , y2 } ) ;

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
    if ( isStamp( annotation ) )
    {
        const { size , turn = Math.PI , x , y } = annotation ;
        return [ { name : 'turn' , x : x + Math.cos( turn ) * size * STAMP_REACH , y : y + Math.sin( turn ) * size * STAMP_REACH } ] ;
    }

    // A dot has nothing to pull.
    if ( isStroke( annotation ) && annotation.points.length < 3 )
    {
        return annotation.points.length < 2 ? [] : gripsOf( straightOf( annotation ) ) ;
    }

    if ( isText( annotation ) || isStroke( annotation ) )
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
export const drawingGripOf = annotation => ( isStamp( annotation ) ? 'turn' : hasEnds( annotation ) ? 'end' : 'bottomRight' ) ;

/**
 * Pulls a point of an annotation to a place, held in the image. A text and a line drawn by
 * hand get larger or smaller, a stamp turns ; anything else follows.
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
    if ( isStamp( annotation ) )
    {
        const dx = point.x - annotation.x ;
        const dy = point.y - annotation.y ;

        // Too near the middle, it would turn at the least move.
        if ( Math.hypot( dx , dy ) < annotation.size * STAMP_RADIUS )
        {
            return annotation ;
        }

        const angle = Math.atan2( dy , dx ) ;

        return { ...annotation , turn : regular ? Math.round( angle / EIGHTH ) * EIGHTH : angle } ;
    }

    if ( isStroke( annotation ) && annotation.points.length < 3 )
    {
        const { x1 , x2 , y1 , y2 } = pullAnnotation( straightOf( annotation ) , name , point , image , { regular } ) ;
        return { ...annotation , points : [ [ x1 , y1 ] , [ x2 , y2 ] ] } ;
    }

    if ( isText( annotation ) || isStroke( annotation ) )
    {
        const { height , width , x , y } = boundsOf( annotation , measure ) ;

        // How far the point went along the diagonal.
        const ratio = ( ( point.x - x ) * width + ( point.y - y ) * height ) / ( width * width + height * height || 1 ) ;

        if ( isStroke( annotation ) )
        {
            // What was already out of the image does not shrink at once.
            const most = Math.max( 1 , Math.min( ( image.width - x ) / ( width || 1 ) , ( image.height - y ) / ( height || 1 ) ) ) ;
            const part = clamp( ratio , Math.min( 1 , LEAST_STROKE / Math.max( width , height , 1 ) ) , most ) ;

            return { ...annotation , points : annotation.points.map( ( [ h , v ] ) => [ x + ( h - x ) * part , y + ( v - y ) * part ] ) } ;
        }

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
 * A line drawn by hand, up to where the pointer is. The points too close to each other are
 * left out ; the last one is always there.
 *
 * @param {Object} annotation
 * @param {{ x : number , y : number }} point
 * @param {{ height : number , width : number }} image
 * @param {Object} [options]
 * @param {number} [options.gap=0] - The least distance between two points, in pixels of the image.
 * @param {boolean} [options.straight=false] - A straight line from the first point, at an eighth of a turn.
 * @returns {Object}
 */
export const extendStroke = ( annotation , point , image , { gap = 0 , straight = false } = {} ) =>
{
    const { points } = annotation ;

    if ( straight )
    {
        return pullAnnotation( { ...annotation , points : [ points[ 0 ] , points[ 0 ] ] } , 'end' , point , image , { regular : true } ) ;
    }

    const last   = points.at( -1 ) ;
    const before = points.at( -2 ) ;

    const near = before && Math.hypot( last[ 0 ] - before[ 0 ] , last[ 1 ] - before[ 1 ] ) < gap ;

    return { ...annotation , points : [ ...near ? points.slice( 0 , -1 ) : points , [ tenth( clamp( point.x , 0 , image.width ) ) , tenth( clamp( point.y , 0 , image.height ) ) ] ] } ;
} ;

/**
 * Turns a stamp.
 *
 * @param {Object} annotation
 * @param {number} by - In radians, clockwise.
 * @returns {Object}
 */
export const turnStamp = ( annotation , by ) => ( { ...annotation , turn : ( ( annotation.turn ?? Math.PI ) + by ) % ( 2 * Math.PI ) } ) ;

/**
 * The number of the next stamp : the first one that is not on the image.
 *
 * @param {Object[]} annotations
 * @returns {number}
 */
export const nextNumber = annotations =>
{
    const taken = new Set( annotations.filter( ( { stamp } ) => stamp === STAMP_LOOKS.NUMBER ).map( ( { number } ) => number ) ) ;

    let number = 1 ;

    while ( taken.has( number ) )
    {
        number++ ;
    }

    return number ;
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
    // Moved or pulled, its many points would be three times longer to write.
    if ( isStroke( annotation ) )
    {
        return { ...annotation , points : annotation.points.map( ( [ x , y ] ) => [ tenth( x ) , tenth( y ) ] ) } ;
    }

    if ( hasEnds( annotation ) || isText( annotation ) || isStamp( annotation ) )
    {
        return annotation ;
    }

    const { height , width , x , y } = boxOf( annotation ) ;

    return { ...annotation , x1 : x , x2 : x + width , y1 : y , y2 : y + height } ;
} ;
