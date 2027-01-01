import { MEDIA_KINDS } from '../files/mediaKind' ;

/**
 * The key held for a command : ⌘ on a Mac, Ctrl elsewhere.
 * @type {string}
 */
export const COMMAND_KEY = 'Command' ;

const { AUDIO , IMAGE , PDF , TEXT , VIDEO } = MEDIA_KINDS ;

/**
 * The keys that do something in the viewer of every file, for the file shown :
 * neither the captions of a video that has none, nor the arrows of an album of
 * one file.
 *
 * The keys have the names of `KeyboardEvent.key`. A shortcut lists all of its
 * own, any one of them being enough ; those of a `combination` are pressed
 * together, those of a `range` are the first and the last.
 *
 * @module helpers/media/viewerShortcuts
 *
 * @param {string} kind - One of `MEDIA_KINDS`.
 * @param {Object} [options]
 * @param {boolean} [options.album=false] - There are other files to go to.
 * @param {boolean} [options.captions=false] - The video has captions.
 * @param {boolean} [options.fullscreen=true] - There is a full screen to go to.
 * @param {boolean} [options.info=false] - There is a panel with what is known of the file.
 * @param {boolean} [options.textSize=false] - The size of a text can be changed.
 * @param {boolean} [options.zoom=true] - The image can be zoomed.
 * @returns {Array<{ combination : (boolean|undefined) , keys : string[] , name : string , range : (boolean|undefined) }>}
 *
 * @example
 * ```js
 * viewerShortcuts( 'image' , { album : true , zoom : false } ) ;
 * // [ { name : 'files' , keys : [ 'ArrowLeft' , 'ArrowRight' ] } , { name : 'ends' , keys : [ 'Home' , 'End' ] } , … ]
 * ```
 */
const viewerShortcuts = ( kind , { album = false , captions = false , fullscreen = true , info = false , textSize = false , zoom = true } = {} ) =>
{
    const isPlayer = kind === AUDIO || kind === VIDEO ;
    const isPdf    = kind === PDF ;
    const isText   = kind === TEXT ;

    return [
        album && { name : 'files' , keys : [ 'ArrowLeft' , 'ArrowRight' ] } ,
        album && !isPdf && !isText && { name : 'ends' , keys : [ 'Home' , 'End' ] } ,

        isPlayer && { name : 'play' , keys : [ ' ' , 'k' ] } ,
        isPlayer && !album && { name : 'skip' , keys : [ 'ArrowLeft' , 'ArrowRight' ] } ,
        isPlayer && { name : 'skipMore' , keys : [ 'j' , 'l' ] } ,
        isPlayer && { name : 'tenths' , keys : [ '0' , '9' ] , range : true } ,
        isPlayer && !album && { name : 'bounds' , keys : [ 'Home' , 'End' ] } ,
        isPlayer && { name : 'volume' , keys : [ 'ArrowUp' , 'ArrowDown' ] } ,
        isPlayer && { name : 'mute' , keys : [ 'm' ] } ,
        kind === VIDEO && captions && { name : 'captions' , keys : [ 'c' ] } ,

        isPdf && { name : 'pages' , keys : [ 'PageUp' , 'PageDown' ] } ,
        isPdf && { name : 'pageEnds' , keys : [ 'Home' , 'End' ] } ,
        isPdf && { name : 'search' , keys : [ COMMAND_KEY , 'f' ] , combination : true } ,
        isPdf && { name : 'rotate' , keys : [ 'r' ] } ,

        isText && { name : 'scroll' , keys : [ 'ArrowUp' , 'ArrowDown' ] } ,
        isText && { name : 'scrollPages' , keys : [ 'PageUp' , 'PageDown' ] } ,
        isText && { name : 'bounds' , keys : [ 'Home' , 'End' ] } ,

        ( isPdf || ( kind === IMAGE && zoom ) ) && { name : 'zoom' , keys : [ '+' , '-' ] } ,
        kind === IMAGE && zoom && { name : 'fit' , keys : [ '0' ] } ,
        isText && textSize && { name : 'textSize' , keys : [ '+' , '-' ] } ,
        isText && textSize && { name : 'textNormal' , keys : [ '0' ] } ,

        info && { name : 'info' , keys : [ 'i' ] } ,
        fullscreen && { name : 'fullscreen' , keys : [ 'f' ] } ,
        fullscreen && { name : 'exit' , keys : [ 'Escape' ] } ,
        { name : 'help' , keys : [ '?' ] } ,
    ]
    .filter( Boolean ) ;
} ;

export default viewerShortcuts ;
