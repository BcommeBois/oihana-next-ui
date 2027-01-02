'use client' ;

import { createContext } from 'react' ;

import { SYSTEM_CONTRAST } from './contrasts' ;
import { NORMAL }          from './textLevels' ;

/**
 * @typedef {Object} DisplayContextValue
 * @property {boolean} canCalm - Whether less motion can be chosen. Not when the application does not offer it.
 * @property {boolean} canChangeFont - Whether the application has a font made to be read.
 * @property {boolean} canSpace - Whether more space in the texts can be chosen. Not when the application does not offer it.
 * @property {string} contrast - What is chosen : `'system'` for the one of the device, `'normal'` or `'more'`.
 * @property {string[]} contrasts - The contrasts offered. None when the application does not offer them.
 * @property {boolean} isCalm - Whether the page moves less, chosen or asked for by the device.
 * @property {boolean} isCalmByDevice - Whether the device asks for it : the choice then changes nothing.
 * @property {boolean} isReadable - Whether the page is in the font made to be read.
 * @property {boolean} isSpaced - Whether the texts have more space.
 * @property {boolean} isContrasted - Whether the page is in more contrast, chosen or asked for by the device.
 * @property {number[]} levels - The sizes of text offered, in percent.
 * @property {() => void} reset - Forgets what was chosen.
 * @property {number} scale - The size of the texts as a ratio : `1.5` at 150. For what is drawn or measured in pixels.
 * @property {( isCalm: boolean ) => void} setCalm - Asks for less motion, or leaves it to the device.
 * @property {( isReadable: boolean ) => void} setReadable - Changes the font, or gives back the ones of the application.
 * @property {( isSpaced: boolean ) => void} setSpaced
 * @property {( contrast: string ) => void} setContrast - Chooses a contrast, one of `contrasts`.
 * @property {( text: number ) => void} setText - Chooses a size, one of `levels`.
 * @property {number} text - The size of the texts, in percent.
 */

/** Without a provider : the size of the browser, the colours of the theme, the movements the device allows, and nothing to choose. */
const DisplayContext = createContext( /** @type {DisplayContextValue} */
( {
    canCalm        : false ,
    canChangeFont  : false ,
    canSpace       : false ,
    contrast       : SYSTEM_CONTRAST ,
    contrasts      : [] ,
    isCalm         : false ,
    isCalmByDevice : false ,
    isContrasted   : false ,
    isReadable     : false ,
    isSpaced       : false ,
    levels         : [ NORMAL ] ,
    reset          : () => {} ,
    scale          : 1 ,
    setCalm        : () => {} ,
    setContrast    : () => {} ,
    setReadable    : () => {} ,
    setSpaced      : () => {} ,
    setText        : () => {} ,
    text           : NORMAL ,
} ) ) ;

DisplayContext.displayName = 'DisplayContext' ;

export default DisplayContext ;
