/**
 * Class name generator of `IconTile`, a drawing on a shape of a colour.
 *
 * @module themes/components/iconTile
 */

import cn from '../helpers/cn' ;

import { LG , MD , SM , XL , XS , XXS } from '../sizing/sizes' ;

import getMaskClasses , { CIRCLE , DECAGON , HEXAGON , HEXAGON_2 , SQUARE , SQUIRCLE } from './mask' ;

export { CIRCLE , DECAGON , HEXAGON , HEXAGON_2 , SQUARE , SQUIRCLE } ;

/** A square with the rounded corners of the theme's fields. @type {string} */
export const ROUNDED = 'rounded' ;

/**
 * @typedef {'circle' | 'decagon' | 'hexagon' | 'hexagon-2' | 'rounded' | 'square' | 'squircle'} IconTileShape
 * @typedef {'xs' | 'sm' | 'md' | 'lg' | 'xl'} IconTileSize
 */

/**
 * Valid shapes : those whose middle holds the whole drawing, corners included.
 * A star, a heart or a triangle would cut them.
 * @type {IconTileShape[]}
 */
export const shapes = [ CIRCLE , SQUARE , ROUNDED , SQUIRCLE , HEXAGON , HEXAGON_2 , DECAGON ] ;

/**
 * Valid sizes, smallest first.
 * @type {IconTileSize[]}
 */
export const sizes = [ XS , SM , MD , LG , XL ] ;

/** The thin edge that keeps a pale colour apart from the page. A mask would cut it. */
const EDGE = 'ring-1 ring-inset ring-base-content/20' ;

const shapeMap =
{
    [ CIRCLE    ] : `rounded-full ${ EDGE }` ,
    [ DECAGON   ] : getMaskClasses( { shape : DECAGON } ) ,
    [ HEXAGON   ] : getMaskClasses( { shape : HEXAGON } ) ,
    [ HEXAGON_2 ] : getMaskClasses( { shape : HEXAGON_2 } ) ,
    [ ROUNDED   ] : `rounded-field ${ EDGE }` ,
    [ SQUARE    ] : EDGE ,
    [ SQUIRCLE  ] : getMaskClasses( { shape : SQUIRCLE } ) ,
} ;

/**
 * The parts of each size : the box, the drawing inside its shape, the drawing
 * `alone`, and the size of the dot shown when there is no drawing.
 *
 * The drawing takes about 60 % of its shape : the narrowest one holds a square
 * of 66 %. Alone, it takes about 80 % of the same box.
 *
 * @type {Object<IconTileSize, { alone : string , box : string , dot : string , drawing : string }>}
 */
const sizeMap =
{
    [ XS ] : { alone : 'size-3.5' , box : 'size-4'  , dot : XXS , drawing : 'size-2.5' } ,
    [ SM ] : { alone : 'size-4'   , box : 'size-5'  , dot : XS  , drawing : 'size-3'   } ,
    [ MD ] : { alone : 'size-5'   , box : 'size-6'  , dot : XS  , drawing : 'size-3.5' } ,
    [ LG ] : { alone : 'size-6.5' , box : 'size-8'  , dot : SM  , drawing : 'size-5'   } ,
    [ XL ] : { alone : 'size-10'  , box : 'size-12' , dot : MD  , drawing : 'size-7'   } ,
} ;

/**
 * The parts of a size.
 *
 * @param {IconTileSize} [size='md']
 * @returns {{ alone : string , box : string , dot : string , drawing : string }}
 *
 * @example
 * ```js
 * getIconTileScale( 'sm' ) ; // → { alone : 'size-4' , box : 'size-5' , dot : 'xs' , drawing : 'size-3' }
 * ```
 */
export const getIconTileScale = ( size = MD ) => sizeMap[ size ] ?? sizeMap[ MD ] ;

/**
 * Generates the className of the box of an `IconTile`.
 *
 * @param {Object} [props]
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @param {boolean} [props.colored=false] - Whether a colour is set inline. Without one, the shape takes the greys of the theme.
 * @param {?IconTileShape} [props.shape='circle'] - Shape of the background. `null` draws none, and keeps the box.
 * @param {IconTileSize} [props.size='md'] - Size of the box.
 * @returns {string}
 *
 * @example
 * ```js
 * getIconTileClassNames( { colored : true , shape : 'squircle' , size : 'lg' } ) ;
 * ```
 */
export const getIconTileClassNames = ({ beforeClassName , className , colored = false , shape = CIRCLE , size = MD } = {}) => cn
(
    beforeClassName ,
    'inline-flex shrink-0 items-center justify-center' ,
    getIconTileScale( size ).box ,
    shape && [
        'forced-color-adjust-none [print-color-adjust:exact]' ,
        shapeMap[ shape ] ?? shapeMap[ CIRCLE ] ,
        !colored && 'bg-base-300 text-base-content/70' ,
    ] ,
    className ,
) ;

export default getIconTileClassNames ;
