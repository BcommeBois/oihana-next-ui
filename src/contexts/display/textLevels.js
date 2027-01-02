/**
 * The sizes of the texts, in percent of the one of the browser.
 *
 * @module contexts/display/textLevels
 */

/**
 * The size of the browser, left as it is.
 * @type {number}
 */
export const NORMAL = 100 ;

/**
 * From this one, `text-large:` applies.
 * @type {number}
 */
export const LARGE = 150 ;

/**
 * From this one, `text-larger:` applies. No size goes further : the titles of
 * `themes/base.css` are made for it.
 * @type {number}
 */
export const LARGER = 200 ;

/**
 * @type {ReadonlyArray<number>}
 */
export const TEXT_LEVELS = Object.freeze( [ NORMAL , 125 , LARGE , LARGER ] ) ;

/**
 * Where the device keeps the settings.
 * @type {string}
 */
export const STORAGE_KEY = 'display' ;

const isLevel = value => Number.isFinite( value ) && value >= NORMAL && value <= LARGER ;

/**
 * @typedef {Object} DisplayOptions
 * @property {boolean} [contrast=true] - Whether the reader may choose the contrast, and the page follows the one of the device. `false` for an application whose colours are not ready for it.
 * @property {number} [defaultText=100] - The size while none is chosen. One of `levels`, else the first of them.
 * @property {string} [font] - A font made to be read, as a CSS `font-family` : `'var(--font-readable)'`. The reader may then ask for it.
 * @property {number[]} [levels=[100, 125, 150, 200]] - The sizes offered, from 100 to 200. The others are left out.
 * @property {boolean} [motion=true] - Whether the reader may ask for less motion, and all the page stops when the device asks for it.
 * @property {boolean} [spacing=true] - Whether the reader may ask for more space in the texts.
 * @property {string} [storageKey='display'] - Where the device keeps the settings.
 */

/**
 * The options, checked. The startup script and the provider read them the same way.
 *
 * @param {DisplayOptions} [options]
 * @returns {{ contrast : boolean , defaultText : number , font : ?string , levels : number[] , motion : boolean , spacing : boolean , storageKey : string }}
 */
export const resolveDisplay = ( { contrast = true , defaultText = NORMAL , font = null , levels = TEXT_LEVELS , motion = true , spacing = true , storageKey = STORAGE_KEY } = {} ) =>
{
    const asked = [ ...new Set( levels.filter( isLevel ) ) ].sort( ( a , b ) => a - b ) ;
    const sizes = asked.length > 0 ? asked : [ ...TEXT_LEVELS ] ;

    return { contrast : contrast !== false , defaultText : sizes.includes( defaultText ) ? defaultText : sizes[ 0 ] , font : font || null , levels : sizes , motion : motion !== false , spacing : spacing !== false , storageKey } ;
} ;

/**
 * What `<html>` says of a size, for the variants `text-large:` and `text-larger:`.
 *
 * @param {number} text
 * @returns {?string} `null` at 100 : the page is left as it is.
 */
export const markOf = text =>
{
    if ( text === NORMAL )
    {
        return null ;
    }

    return [ text >= LARGE && 'large' , text >= LARGER && 'larger' ].filter( Boolean ).join( ' ' ) ;
} ;
