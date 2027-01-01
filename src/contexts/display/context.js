'use client' ;

import { createContext } from 'react' ;

import { NORMAL } from './textLevels' ;

/**
 * @typedef {Object} DisplayContextValue
 * @property {number[]} levels - The sizes of text offered, in percent.
 * @property {() => void} reset - Forgets what was chosen.
 * @property {number} scale - The size of the texts as a ratio : `1.5` at 150. For what is drawn or measured in pixels.
 * @property {( text: number ) => void} setText - Chooses a size, one of `levels`.
 * @property {number} text - The size of the texts, in percent.
 */

/** Without a provider : the size of the browser, and nothing to choose. */
const DisplayContext = createContext( /** @type {DisplayContextValue} */
( {
    levels  : [ NORMAL ] ,
    reset   : () => {} ,
    scale   : 1 ,
    setText : () => {} ,
    text    : NORMAL ,
} ) ) ;

DisplayContext.displayName = 'DisplayContext' ;

export default DisplayContext ;
