import { FONT_ATTRIBUTE , FONT_VARIABLE , READABLE_FONT } from './reading' ;

/**
 * Writes the page in the font made to be read, as the startup script of `getDisplayScript` does.
 *
 * @module contexts/display/applyFont
 *
 * @param {?string} font - A CSS `font-family`, or `null` for the fonts of the application.
 * @returns {void}
 */
const applyFont = font =>
{
    const root = document.documentElement ;

    if ( font )
    {
        root.setAttribute( FONT_ATTRIBUTE , READABLE_FONT ) ;
        root.style.setProperty( FONT_VARIABLE , font ) ;
    }
    else
    {
        root.removeAttribute( FONT_ATTRIBUTE ) ;
        root.style.removeProperty( FONT_VARIABLE ) ;
    }
} ;

export default applyFont ;
