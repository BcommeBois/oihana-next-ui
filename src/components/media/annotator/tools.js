import {
    MdApproval ,
    MdBlurOn ,
    MdBorderColor ,
    MdCheck ,
    MdClose ,
    MdCropSquare ,
    MdHorizontalRule ,
    MdLooksOne ,
    MdNearMe ,
    MdOutlineCreate ,
    MdPriorityHigh ,
    MdQuestionMark ,
    MdRadioButtonUnchecked ,
    MdSouthWest ,
    MdTitle ,
} from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { ANNOTATION_TYPES , STAMP_LOOKS } from '../../../helpers/images/annotations/annotationShapes' ;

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
 * What a stamp says, chosen beside the colours.
 */
export const STAMPS =
{
    [ STAMP_LOOKS.CHECK ]       : { Icon : MdCheck        , name : 'Check mark'       } ,
    [ STAMP_LOOKS.CROSS ]       : { Icon : MdClose        , name : 'Cross'            } ,
    [ STAMP_LOOKS.QUESTION ]    : { Icon : MdQuestionMark , name : 'Question mark'    } ,
    [ STAMP_LOOKS.EXCLAMATION ] : { Icon : MdPriorityHigh , name : 'Exclamation mark' } ,
    [ STAMP_LOOKS.NUMBER ]      : { Icon : MdLooksOne     , name : 'Number'           } ,
} ;

/** @type {string[]} */
export const DEFAULT_STAMPS = Object.keys( STAMPS ) ;

/**
 * The tools of the annotator : their icon, their key and their name in English.
 *
 * @module components/media/annotator/tools
 */
export const TOOLS =
{
    [ SELECT ]                  : { Icon : MdNearMe        , key : 'v' , name : 'Select'      } ,
    [ ANNOTATION_TYPES.ARROW ]  : { Icon : MdSouthWest     , key : 'a' , name : 'Arrow'       } ,
    [ ANNOTATION_TYPES.TEXT ]   : { Icon : MdTitle         , key : 't' , name : 'Text'        } ,
    [ SHAPE ]                   : { name : 'Shapes' } ,
    [ ANNOTATION_TYPES.PEN ]    : { Icon : MdOutlineCreate , key : 'p' , name : 'Pen'         } ,
    [ ANNOTATION_TYPES.MARKER ] : { Icon : MdBorderColor   , key : 'h' , name : 'Highlighter' } ,
    [ ANNOTATION_TYPES.STAMP ]  : { Icon : MdApproval      , key : 's' , name : 'Stamp'       } ,
    [ ANNOTATION_TYPES.HIDE ]   : { Icon : MdBlurOn        , key : 'm' , name : 'Hide'        } ,
} ;

/** @type {string[]} */
export const DEFAULT_TOOLS = Object.keys( TOOLS ).filter( name => name !== SELECT ) ;

/**
 * The name of a tool, of what it draws, or of what a stamp says.
 *
 * @param {string} type
 * @param {Object} labels
 * @returns {string}
 */
export const nameFor = ( type , labels ) => labels.tools?.[ type ] ?? labels.shapes?.[ type ] ?? labels.stamps?.[ type ] ?? ( TOOLS[ type ] ?? SHAPES[ type ] ?? STAMPS[ type ] )?.name ?? type ;

/**
 * The name of an annotation, with its words or what the stamp says.
 *
 * @param {Object} annotation
 * @param {Object} labels
 * @returns {string}
 */
export const describeAnnotation = ( { number , stamp , text , type } , labels ) =>
{
    const name = nameFor( type , labels ) ;
    const said = text ?? number ?? ( stamp && nameFor( stamp , labels ) ) ;

    return said ? format( labels.named ?? '{0} : {1}' , name , said ) : name ;
} ;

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
 * The colour a highlighter has at first : the yellow, when it is one of them.
 *
 * @param {Array<{ id? : string , value : string }>} colors
 * @returns {string|undefined}
 */
export const markerColorOf = colors => colors.find( ( { id } ) => id === 'yellow' )?.value ;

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
