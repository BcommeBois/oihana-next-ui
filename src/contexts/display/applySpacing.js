import { SPACING_ATTRIBUTE , WIDE_SPACING } from './reading' ;

/**
 * Gives more space to the texts of the page, as the startup script of `getDisplayScript` does.
 *
 * @module contexts/display/applySpacing
 *
 * @param {boolean} isSpaced
 * @returns {void}
 */
const applySpacing = isSpaced =>
{
    const root = document.documentElement ;

    if ( isSpaced )
    {
        root.setAttribute( SPACING_ATTRIBUTE , WIDE_SPACING ) ;
    }
    else
    {
        root.removeAttribute( SPACING_ATTRIBUTE ) ;
    }
} ;

export default applySpacing ;
