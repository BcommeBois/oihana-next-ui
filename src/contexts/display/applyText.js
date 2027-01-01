import { markOf } from './textLevels' ;

/**
 * Writes the size of the texts on the page, as the startup script of `getDisplayScript` does.
 *
 * @module contexts/display/applyText
 *
 * @param {number} text - In percent.
 * @returns {void}
 */
const applyText = text =>
{
    const root = document.documentElement ;
    const mark = markOf( text ) ;

    if ( mark === null )
    {
        root.removeAttribute( 'data-display-text' ) ;
        root.style.removeProperty( '--display-text' ) ;
        return ;
    }

    root.setAttribute( 'data-display-text' , mark ) ;
    root.style.setProperty( '--display-text' , String( text / 100 ) ) ;
} ;

export default applyText ;
