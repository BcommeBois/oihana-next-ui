import { MORE_CONTRAST } from './contrasts' ;

/**
 * Writes the contrast on the page, as the startup script of `getDisplayScript` does.
 *
 * @module contexts/display/applyContrast
 *
 * @param {boolean} isContrasted
 * @returns {void}
 */
const applyContrast = isContrasted =>
{
    const root = document.documentElement ;

    if ( isContrasted )
    {
        root.setAttribute( 'data-display-contrast' , MORE_CONTRAST ) ;
    }
    else
    {
        root.removeAttribute( 'data-display-contrast' ) ;
    }
} ;

export default applyContrast ;
