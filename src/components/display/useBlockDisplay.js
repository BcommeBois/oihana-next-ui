'use client' ;

import { useState } from 'react' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import { MORE_CONTRAST } from '../../contexts/display/contrasts' ;

import useStoredValue from '../../hooks/useStoredValue' ;

/**
 * The size of a block as it comes.
 * @type {number}
 */
export const NORMAL = 100 ;

/**
 * The sizes of a block, in percent. Under 100, for a wide table.
 * @type {ReadonlyArray<number>}
 */
export const BLOCK_LEVELS = Object.freeze( [ 75 , NORMAL , 125 , 150 , 200 ] ) ;

/**
 * @typedef {Object} BlockDisplay
 * @property {boolean} canEnlarge
 * @property {boolean} canReduce
 * @property {boolean} isContrasted - Whether the block is in more contrast by itself. Never when the page is.
 * @property {boolean} isPageContrasted - Whether the page is : there is nothing more to ask for the block.
 * @property {() => void} enlarge - The next size.
 * @property {() => void} reduce - The size before.
 * @property {() => void} reset - Back to 100. The contrast stays.
 * @property {number} text - In percent.
 * @property {() => void} toggleContrast
 */

/**
 * The size and the contrast of one block of the page, over the ones of the page.
 *
 * @module components/display/useBlockDisplay
 *
 * @param {?string} [storageKey] - Keeps the choice on the device, for every block that has this key. Without it, it is forgotten with the block.
 * @param {*} [subject] - What the block shows. Without a key, another one starts at 100 again.
 * @returns {BlockDisplay}
 */
const useBlockDisplay = ( storageKey , subject ) =>
{
    const { isContrasted : isPageContrasted } = useDisplay() ;

    const [ chosen , setChosen ] = useState( null ) ;
    const [ stored , save ]      = useStoredValue( storageKey ?? null , null , { cookie : false } ) ;

    const choice = storageKey ? stored : chosen?.subject === subject ? chosen : null ;

    const contrast = choice?.contrast === MORE_CONTRAST ;
    const place    = BLOCK_LEVELS.indexOf( BLOCK_LEVELS.includes( choice?.text ) ? choice.text : NORMAL ) ;

    const keep = next =>
    {
        const value = { contrast : contrast ? MORE_CONTRAST : null , text : BLOCK_LEVELS[ place ] , ...next } ;

        if ( storageKey )
        {
            save( value ) ;
        }
        else
        {
            setChosen( { ...value , subject } ) ;
        }
    } ;

    const go = step => keep( { text : BLOCK_LEVELS[ Math.min( Math.max( place + step , 0 ) , BLOCK_LEVELS.length - 1 ) ] } ) ;

    return {
        canEnlarge     : place < BLOCK_LEVELS.length - 1 ,
        canReduce      : place > 0 ,
        enlarge        : () => go( 1 ) ,
        isContrasted   : contrast && !isPageContrasted ,
        isPageContrasted ,
        reduce         : () => go( -1 ) ,
        reset          : () => keep( { text : NORMAL } ) ,
        text           : BLOCK_LEVELS[ place ] ,
        toggleContrast : () => keep( { contrast : contrast ? null : MORE_CONTRAST } ) ,
    } ;
} ;

export default useBlockDisplay ;

/**
 * What draws a block at a size. Not for what scrolls : for its content.
 *
 * @param {number} text
 * @returns {Object} Nothing at 100.
 */
export const sizeProps = text => ( text === NORMAL ? {} : { 'data-display-zoom' : '' , style : { '--display-zoom' : text / 100 } } ) ;

/**
 * What draws a block in more contrast. It needs a ground of its own, `bg-base-100`.
 *
 * @param {boolean} isContrasted
 * @returns {Object} Nothing otherwise.
 */
export const contrastProps = isContrasted => ( isContrasted ? { 'data-display-contrast' : MORE_CONTRAST } : {} ) ;
