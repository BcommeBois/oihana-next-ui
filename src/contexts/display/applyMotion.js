import { LESS_MOTION , MOTION_ATTRIBUTE } from './motion' ;

/**
 * Stops the movements of the page, as the startup script of `getDisplayScript` does.
 *
 * @module contexts/display/applyMotion
 *
 * @param {boolean} isCalm
 * @returns {void}
 */
const applyMotion = isCalm =>
{
    const root = document.documentElement ;

    if ( isCalm )
    {
        root.setAttribute( MOTION_ATTRIBUTE , LESS_MOTION ) ;
    }
    else
    {
        root.removeAttribute( MOTION_ATTRIBUTE ) ;
    }
} ;

export default applyMotion ;
