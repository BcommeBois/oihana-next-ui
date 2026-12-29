/**
 * The startup script of a page built once, in one language : a reader who chose
 * another one sees nothing until `LangProvider` has put it, in place of an
 * instant of the wrong language.
 *
 * Only for prerendered pages, those of `initServerI18n( { static : true } )` : a
 * server that reads the cookie already answers in the right language.
 *
 * Put it in `<head>`, with `suppressHydrationWarning` on `<html>`. It needs
 * `themes/base.css`, which hides the page. The page is back after `timeout`,
 * whatever happens.
 *
 * @module contexts/lang/getLangScript
 *
 * @param {Object} options
 * @param {string} options.lang - The language the page is built in.
 * @param {string[]} options.languages - The languages of the application, as `LangProvider` has them.
 * @param {string} [options.storageKey='lang'] - The one of `LangProvider`.
 * @param {number} [options.timeout=3000] - How long the page may stay hidden, in milliseconds.
 * @returns {string}
 *
 * @example
 * ```jsx
 * <script dangerouslySetInnerHTML={ { __html : getLangScript( { lang : 'en' , languages : [ 'en' , 'fr' ] } ) } } />
 * ```
 */
import toScriptLiteral from '../../helpers/toScriptLiteral' ;

import LANG_PENDING from './langPending' ;

const getLangScript = ( { lang , languages , storageKey = 'lang' , timeout = 3000 } ) => `
(function ()
{
    try
    {
        const stored = JSON.parse( localStorage.getItem( ${ toScriptLiteral( storageKey ) } ) ) ;

        if ( stored === ${ toScriptLiteral( lang ) } || !${ toScriptLiteral( languages ) }.includes( stored ) )
        {
            return ;
        }

        const root = document.documentElement ;

        root.setAttribute( '${ LANG_PENDING }' , '' ) ;

        setTimeout( function () { root.removeAttribute( '${ LANG_PENDING }' ) ; } , ${ timeout } ) ;
    }
    catch
    {
        // No storage, or not a language : the page stays as it is.
    }
})();
` ;

export default getLangScript ;
