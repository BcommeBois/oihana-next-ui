import chroma from 'chroma-js' ;

/**
 * What can be put on an image.
 * @type {Readonly<{ ARROW : string , ELLIPSE : string , HIDE : string , LINE : string , MARKER : string , PEN : string , RECTANGLE : string , STAMP : string , TEXT : string }>}
 */
export const ANNOTATION_TYPES = Object.freeze( { ARROW : 'arrow' , ELLIPSE : 'ellipse' , HIDE : 'hide' , LINE : 'line' , MARKER : 'marker' , PEN : 'pen' , RECTANGLE : 'rectangle' , STAMP : 'stamp' , TEXT : 'text' } ) ;

/**
 * What a stamp says.
 * @type {Readonly<{ CHECK : string , CROSS : string , EXCLAMATION : string , NUMBER : string , QUESTION : string }>}
 */
export const STAMP_LOOKS = Object.freeze( { CHECK : 'check' , CROSS : 'cross' , EXCLAMATION : 'exclamation' , NUMBER : 'number' , QUESTION : 'question' } ) ;

/**
 * How a hidden area looks : large squares, or one plain colour.
 * @type {Readonly<{ PLAIN : string , TILES : string }>}
 */
export const HIDE_LOOKS = Object.freeze( { PLAIN : 'plain' , TILES : 'tiles' } ) ;

/** The height of a text, for a thickness of `1`. @type {number} */
export const TEXT_RATIO = 4.2 ;

/** The radius of a stamp, and from its middle to its point, for a thickness of `1`. */
export const STAMP_RADIUS = 3.1 ;
export const STAMP_REACH  = 5 ;

/** How wide a highlighter is, for a thickness of `1`, and how much of its colour is seen. */
const MARKER_WIDTH = 3.4 ;
const MARKER_ALPHA = 0.42 ;

/** Half the opening of the point of a stamp, in radians. @type {number} */
const STAMP_OPENING = 0.62 ;

/** From one line of a text to the next, for a height of `1`. @type {number} */
export const LINE_HEIGHT = 1.2 ;

const DARK  = '#1c1c1e' ;
const LIGHT = '#ffffff' ;

/** Under that contrast with white, a colour has a dark outline. @type {number} */
const LEAST_CONTRAST = 1.6 ;

/** The most squares of a hidden area. @type {number} */
const MOST_TILES = 500 ;

/** The squares take one of these tones, from the first to the second of the area. @type {number} */
const TONES = 8 ;

const GREYS = [ [ 120 , 120 , 120 ] , [ 190 , 190 , 190 ] ] ;

const round = value => Math.round( value * 10 ) / 10 ;

/**
 * The colour of the outline, that keeps a drawing readable on any image.
 *
 * @param {string} color - Any colour chroma accepts.
 * @returns {string}
 */
export const outlineOn = color =>
{
    try
    {
        return chroma.contrast( color , LIGHT ) < LEAST_CONTRAST ? DARK : LIGHT ;
    }
    catch
    {
        return LIGHT ;
    }
} ;

/**
 * The corner of a box and its size, whichever way it was drawn.
 *
 * @param {{ x1 : number , x2 : number , y1 : number , y2 : number }} annotation
 * @returns {{ height : number , width : number , x : number , y : number }}
 */
export const boxOf = ( { x1 , x2 , y1 , y2 } ) => (
{
    height : Math.abs( y2 - y1 ) ,
    width  : Math.abs( x2 - x1 ) ,
    x      : Math.min( x1 , x2 ) ,
    y      : Math.min( y1 , y2 ) ,
} ) ;

/**
 * The same numbers each time for the same seed.
 */
const randomFrom = seed =>
{
    let state = seed ;

    return () =>
    {
        state = ( state + 0x6D2B79F5 ) | 0 ;

        let value = Math.imul( state ^ ( state >>> 15 ) , 1 | state ) ;
        value = ( value + Math.imul( value ^ ( value >>> 7 ) , 61 | value ) ) ^ value ;

        return ( ( value ^ ( value >>> 14 ) ) >>> 0 ) / 4294967296 ;
    } ;
} ;

const arrow = ( { color , size , x1 , x2 , y1 , y2 } ) =>
{
    const length = Math.hypot( x2 - x1 , y2 - y1 ) || 1 ;

    const ux = ( x2 - x1 ) / length ;
    const uy = ( y2 - y1 ) / length ;

    const head = Math.min( length * 0.6 , size * 5 ) ;
    const wing = head * 0.42 ;
    const neck = Math.min( size * 0.95 , wing * 0.6 ) ;
    const tail = size * 0.12 ;

    // A point of the arrow : how far along it, and how far on its side.
    const at = ( along , aside ) => `${ round( x1 + ux * along - uy * aside ) } ${ round( y1 + uy * along + ux * aside ) }` ;

    const points =
    [
        at( 0 , tail ) ,
        at( length - head * 0.86 , neck ) ,
        at( length - head , wing ) ,
        at( length , 0 ) ,
        at( length - head , -wing ) ,
        at( length - head * 0.86 , -neck ) ,
        at( 0 , -tail ) ,
    ] ;

    return [ { d : `M${ points.join( 'L' ) }Z` , fill : color , outline : outlineOn( color ) , outlineWidth : size * 0.28 } ] ;
} ;

/** The line of a shape, or the whole of it when it is `filled`. */
const traced = ( d , { color , filled , size } ) => [ { d , fill : filled ? color : undefined , line : color , lineWidth : size , outline : outlineOn( color ) , outlineWidth : size * 0.28 } ] ;

const line = ( { x1 , x2 , y1 , y2 , ...rest } ) => traced( `M${ round( x1 ) } ${ round( y1 ) }L${ round( x2 ) } ${ round( y2 ) }` , { ...rest , filled : false } ) ;

const ellipse = annotation =>
{
    const { height , width , x , y } = boxOf( annotation ) ;

    const half = across => `a${ round( width / 2 ) } ${ round( height / 2 ) } 0 0 1 ${ round( across ) } 0` ;

    return traced( `M${ round( x ) } ${ round( y + height / 2 ) }${ half( width ) }${ half( -width ) }Z` , annotation ) ;
} ;

const rectangle = annotation =>
{
    const { height , width , x , y } = boxOf( annotation ) ;

    const radius = round( Math.min( annotation.size * 1.3 , width / 2 , height / 2 ) ) ;

    const corner = ( dx , dy ) => `a${ radius } ${ radius } 0 0 1 ${ dx } ${ dy }` ;

    const across = round( width - 2 * radius ) ;
    const down   = round( height - 2 * radius ) ;

    return traced( `M${ round( x + radius ) } ${ round( y ) }h${ across }${ corner( radius , radius ) }v${ down }${ corner( -radius , radius ) }h${ -across }${ corner( -radius , -radius ) }v${ -down }${ corner( radius , -radius ) }Z` , annotation ) ;
} ;

const text = ( { color , size , text : words = '' , x , y } ) =>
{
    const height = size * TEXT_RATIO ;

    return words.split( '\n' ).map( ( line , rank ) => (
    {
        fill         : color ,
        height ,
        outline      : outlineOn( color ) ,
        outlineWidth : size * 0.28 ,
        text         : line ,
        x            : round( x ) ,
        y            : round( y + height * ( rank * LINE_HEIGHT + 0.95 ) ) ,
    } ) ) ;
} ;

/** A line drawn by hand : rounded from the middle of a segment to the middle of the next. */
const stroke = points =>
{
    const at = ( [ x , y ] ) => `${ round( x ) } ${ round( y ) }` ;

    // A dot : a line with no length would not be drawn everywhere.
    if ( points.length < 2 )
    {
        return points.length === 0 ? '' : `M${ at( points[ 0 ] ) }h0.1` ;
    }

    const curves = points.slice( 1 , -1 ).map( ( point , rank ) =>
    {
        const next = points[ rank + 2 ] ;
        return `Q${ at( point ) } ${ at( [ ( point[ 0 ] + next[ 0 ] ) / 2 , ( point[ 1 ] + next[ 1 ] ) / 2 ] ) }` ;
    } ) ;

    return `M${ at( points[ 0 ] ) }${ curves.join( '' ) }L${ at( points.at( -1 ) ) }` ;
} ;

const pen = ( { points = [] , ...rest } ) => traced( stroke( points ) , { ...rest , filled : false } ) ;

/** No outline : what is under it has to be read. */
const marker = ( { color , points = [] , size } ) => [ { alpha : MARKER_ALPHA , d : stroke( points ) , line : color , lineWidth : size * MARKER_WIDTH } ] ;

const GLYPHS = { [ STAMP_LOOKS.EXCLAMATION ] : '!' , [ STAMP_LOOKS.QUESTION ] : '?' } ;

/** A disc with a point, and what it says. */
const stamp = ( { color , number = 1 , size , stamp : look , turn = Math.PI , x , y } ) =>
{
    const radius = size * STAMP_RADIUS ;
    const ink    = outlineOn( color ) ;

    const around = ( angle , far ) => `${ round( x + Math.cos( angle ) * far ) } ${ round( y + Math.sin( angle ) * far ) }` ;

    const drop =
    {
        d            : `M${ around( turn + STAMP_OPENING , radius ) }A${ round( radius ) } ${ round( radius ) } 0 1 1 ${ around( turn - STAMP_OPENING , radius ) }L${ around( turn , size * STAMP_REACH ) }Z` ,
        fill         : color ,
        outline      : ink ,
        outlineWidth : size * 0.28 ,
    } ;

    const at = ( across , down ) => `${ round( x + across * radius ) } ${ round( y + down * radius ) }` ;

    if ( look === STAMP_LOOKS.CHECK )
    {
        return [ drop , { d : `M${ at( -0.42 , 0.04 ) }L${ at( -0.1 , 0.36 ) }L${ at( 0.46 , -0.32 ) }` , line : ink , lineWidth : radius * 0.24 } ] ;
    }

    if ( look === STAMP_LOOKS.CROSS )
    {
        return [ drop , { d : `M${ at( -0.34 , -0.34 ) }L${ at( 0.34 , 0.34 ) }M${ at( 0.34 , -0.34 ) }L${ at( -0.34 , 0.34 ) }` , line : ink , lineWidth : radius * 0.24 } ] ;
    }

    const words  = GLYPHS[ look ] ?? String( number ) ;
    const height = radius * Math.min( 1.32 , 2.2 / words.length ) ;

    // The middle of a digit is about a third of its height over the line it stands on.
    return [ drop , { centered : true , fill : ink , height , text : words , x : round( x ) , y : round( y + height * 0.35 ) } ] ;
} ;

/**
 * 🔑 The tones of the squares are drawn at random between two tones of what is around :
 * no square says what was under it, as the average of its own pixels would.
 */
const hide = annotation =>
{
    const box = boxOf( annotation ) ;

    // Whole pixels, outwards : a half covered pixel would let a part of the image through.
    const x      = Math.floor( box.x ) ;
    const y      = Math.floor( box.y ) ;
    const width  = Math.ceil( box.x + box.width  ) - x ;
    const height = Math.ceil( box.y + box.height ) - y ;

    const whole = `M${ x } ${ y }h${ width }v${ height }h${ -width }Z` ;

    if ( annotation.look === HIDE_LOOKS.PLAIN )
    {
        return [ { d : whole , fill : DARK } ] ;
    }

    const [ from , to ] = annotation.tones ?? GREYS ;

    const toneAt = part => `rgb(${ from.map( ( value , rank ) => Math.round( value + ( to[ rank ] - value ) * part ) ).join( ' ' ) })` ;

    const side = Math.max( annotation.size * 1.6 , Math.sqrt( width * height / MOST_TILES ) ) ;

    const rows    = Math.max( 1 , Math.round( height / side ) ) ;
    const columns = Math.max( 1 , Math.round( width  / side ) ) ;

    const random = randomFrom( annotation.id ) ;

    const paths = Array.from( { length : TONES } , () => '' ) ;

    for ( let row = 0 ; row < rows ; row++ )
    {
        for ( let column = 0 ; column < columns ; column++ )
        {
            const left   = Math.round( x + column * width / columns ) ;
            const top    = Math.round( y + row * height / rows ) ;
            const right  = Math.round( x + ( column + 1 ) * width / columns ) ;
            const bottom = Math.round( y + ( row + 1 ) * height / rows ) ;

            paths[ Math.floor( random() * TONES ) ] += `M${ left } ${ top }H${ right }V${ bottom }H${ left }Z` ;
        }
    }

    return [
        // Under the squares, so that nothing shows between two of them.
        { d : whole , fill : toneAt( 0.5 ) } ,
        ...paths.map( ( d , rank ) => ( { d , fill : toneAt( rank / ( TONES - 1 ) ) } ) ).filter( ( { d } ) => d ) ,
    ] ;
} ;

const SHAPES = { arrow , ellipse , hide , line , marker , pen , rectangle , stamp , text } ;

/**
 * What an annotation is made of : paths and lines of text, in the pixels of the image.
 * The screen and the file draw the same ones.
 *
 * Pure : no page, no canvas.
 *
 * @module helpers/images/annotations/annotationShapes
 *
 * @param {Object} annotation - One of the list `ImageAnnotator` gives.
 * @returns {Array<{ alpha? : number , centered? : boolean , d? : string , text? : string , x? : number , y? : number , height? : number , fill? : string , line? : string , lineWidth? : number , outline? : string , outlineWidth? : number }>}
 *
 * @example
 * ```js
 * annotationShapes( { color : '#00d13b' , id : 1 , size : 7 , type : 'arrow' , x1 : 0 , x2 : 100 , y1 : 0 , y2 : 0 } ) ;
 * // [ { d : 'M0 0.8L…Z' , fill : '#00d13b' , outline : '#ffffff' , … } ]
 * ```
 */
const annotationShapes = annotation => SHAPES[ annotation?.type ]?.( annotation ) ?? [] ;

/** What is under the rest, the lowest first. */
const UNDER = [ ANNOTATION_TYPES.HIDE , ANNOTATION_TYPES.MARKER ] ;

/**
 * The order they are drawn in : what hides goes first, then the highlighter. An arrow over
 * them stays seen.
 *
 * @param {Object[]} annotations
 * @returns {Object[]}
 */
export const inDrawingOrder = annotations =>
[
    ...UNDER.flatMap( under => annotations.filter( ( { type } ) => type === under ) ) ,
    ...annotations.filter( ( { type } ) => !UNDER.includes( type ) ) ,
] ;

export default annotationShapes ;
