import {
    MdBlurOn ,
    MdCropSquare ,
    MdHorizontalRule ,
    MdNearMe ,
    MdRadioButtonUnchecked ,
    MdSouthWest ,
    MdTitle ,
} from 'react-icons/md' ;

import { ANNOTATION_TYPES } from '../../../helpers/images/annotations/annotationShapes' ;

/**
 * The tool that takes what is already drawn. It is always there.
 * @type {string}
 */
export const SELECT = 'select' ;

/**
 * The tool of the shapes : which one is chosen beside the colours.
 * @type {string}
 */
export const SHAPE = 'shape' ;

/**
 * The shapes, with the key that takes each one.
 */
export const SHAPES =
{
    [ ANNOTATION_TYPES.RECTANGLE ] : { Icon : MdCropSquare           , key : 'r' , name : 'Rectangle' } ,
    [ ANNOTATION_TYPES.ELLIPSE ]   : { Icon : MdRadioButtonUnchecked , key : 'o' , name : 'Circle'    } ,
    [ ANNOTATION_TYPES.LINE ]      : { Icon : MdHorizontalRule       , key : 'l' , name : 'Line'      } ,
} ;

/** @type {string[]} */
export const DEFAULT_SHAPES = Object.keys( SHAPES ) ;

/**
 * The tools of the annotator : their icon, their key and their name in English.
 *
 * @module components/media/annotator/tools
 */
export const TOOLS =
{
    [ SELECT ]                 : { Icon : MdNearMe    , key : 'v' , name : 'Select' } ,
    [ ANNOTATION_TYPES.ARROW ] : { Icon : MdSouthWest , key : 'a' , name : 'Arrow'  } ,
    [ ANNOTATION_TYPES.TEXT ]  : { Icon : MdTitle     , key : 't' , name : 'Text'   } ,
    [ SHAPE ]                  : { name : 'Shapes' } ,
    [ ANNOTATION_TYPES.HIDE ]  : { Icon : MdBlurOn    , key : 'm' , name : 'Hide'   } ,
} ;

/** @type {string[]} */
export const DEFAULT_TOOLS = [ ANNOTATION_TYPES.ARROW , ANNOTATION_TYPES.TEXT , SHAPE , ANNOTATION_TYPES.HIDE ] ;

/**
 * The name of a tool, or of what it draws.
 *
 * @param {string} type
 * @param {Object} labels
 * @returns {string}
 */
export const nameFor = ( type , labels ) => labels.tools?.[ type ] ?? labels.shapes?.[ type ] ?? ( TOOLS[ type ] ?? SHAPES[ type ] )?.name ?? type ;

/**
 * The colours to choose from. `id` finds the name in the i18n `colors`.
 * @type {Array<{ id? : string , label? : string , value : string }>}
 */
export const DEFAULT_COLORS =
[
    { id : 'green'  , value : '#00d13b' } ,
    { id : 'red'    , value : '#ef2b2d' } ,
    { id : 'orange' , value : '#ff9500' } ,
    { id : 'yellow' , value : '#ffd60a' } ,
    { id : 'blue'   , value : '#0a84ff' } ,
    { id : 'black'  , value : '#1c1c1e' } ,
    { id : 'white'  , value : '#ffffff' } ,
] ;

/**
 * The thicknesses, for an image whose largest side is 1200 pixels.
 * @type {{ thin : number , medium : number , thick : number }}
 */
export const THICKNESSES = { thin : 4 , medium : 7 , thick : 12 } ;

/**
 * A thickness for an image : a photo of a phone has larger pixels than a small picture,
 * once both are shown whole.
 *
 * @param {string} name
 * @param {{ height : number , width : number }} image
 * @returns {number}
 */
export const thicknessFor = ( name , { height , width } ) => ( THICKNESSES[ name ] ?? THICKNESSES.medium ) * Math.max( height , width ) / 1200 ;
