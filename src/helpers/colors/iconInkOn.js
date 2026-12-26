/**
 * Picks the ink of an ICON on a given colour : white on a colour the eye sees
 * dark, black on the others.
 *
 * 🔑 **Not `readableOn`**, made for text : it takes the higher contrast, which
 * is black on a teal or a mid blue, and looks heavy around a drawing. A
 * drawing needs less contrast than a text (3:1 against 4.5:1), and white has
 * it on nearly all of those colours. Where it does not — a few bright greens —
 * the ink is black.
 *
 * @module helpers/colors/iconInkOn
 *
 * @param {?string} color - Any colour chroma accepts.
 * @returns {string} `#ffffff` or `#000000` ; black when it is not a colour.
 *
 * @example
 * ```js
 * iconInkOn( '#0D9488' ) ; // → '#ffffff' — readableOn gives '#000000'
 * iconInkOn( '#FDE68A' ) ; // → '#000000'
 * ```
 */

import chroma from 'chroma-js' ;

import { BLACK , WHITE } from './readableOn' ;

/** The least contrast of a drawing on its background (WCAG 1.4.11). @type {number} */
const CONTRAST = 3 ;

/** The perceived brightness (YIQ, 0 to 255) under which a colour is dark. @type {number} */
const DARK = 128 ;

const iconInkOn = color =>
{
    try
    {
        const [ red , green , blue ] = chroma( color ).rgb() ;

        const brightness = ( red * 299 + green * 587 + blue * 114 ) / 1000 ;

        return brightness < DARK && chroma.contrast( color , WHITE ) >= CONTRAST ? WHITE : BLACK ;
    }
    catch
    {
        return BLACK ;
    }
} ;

export default iconInkOn ;
