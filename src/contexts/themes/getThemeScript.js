/**
 * Create the inline theme bootstrap script.
 *
 * This script runs BEFORE React hydration
 * to prevent theme flashing (FOUC).
 *
 * @param {Object} options
 * @param {string} options.light
 * @param {string} options.dark
 * @param {string} [options.storageKey='theme'] - The one of `ThemesProvider`.
 *
 * @returns {string}
 */

import toScriptLiteral from '../../helpers/toScriptLiteral' ;

const getThemeScript = ( { light , dark , storageKey = 'theme' } ) =>
{
    return `
(function ()
{
    const storageKey = ${ toScriptLiteral( storageKey ) } ;
    const light      = ${ toScriptLiteral( light ) } ;
    const dark       = ${ toScriptLiteral( dark ) } ;

    let stored = null ;

    try
    {
        stored = localStorage.getItem( storageKey ) ;
    }
    catch
    {
        // Blocked : the theme of the system.
    }

    let isDark ;

    if ( stored !== null )
    {
        try
        {
            isDark = JSON.parse( stored ) ;
        }
        catch
        {
            isDark = false ;
        }
    }
    else
    {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches ;
    }

    const root = document.documentElement ;

    root.setAttribute( 'data-theme' , isDark ? dark   : light  ) ;
    root.setAttribute( 'data-dark'  , isDark ? 'true' : 'false') ;
})();
`;
}

export default getThemeScript ;