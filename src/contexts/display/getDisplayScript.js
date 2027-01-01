/**
 * The startup script of the display settings : the page opens with the size of
 * text the reader chose, rather than growing once React runs.
 *
 * Put it in `<head>`, with `suppressHydrationWarning` on `<html>`. It needs
 * `themes/base.css`. Give it the options of `ApplicationProviders`' `display`.
 *
 * @module contexts/display/getDisplayScript
 *
 * @param {import('./textLevels').DisplayOptions} [options]
 * @returns {string}
 *
 * @example
 * ```jsx
 * <script dangerouslySetInnerHTML={ { __html : getDisplayScript( config.display ) } } />
 * ```
 */
import toScriptLiteral from '../../helpers/toScriptLiteral' ;

import { markOf , resolveDisplay } from './textLevels' ;

const getDisplayScript = options =>
{
    const { defaultText , levels , storageKey } = resolveDisplay( options ) ;

    return `
(function ()
{
    const marks = ${ toScriptLiteral( levels.map( level => [ level , markOf( level ) ] ) ) } ;

    let chosen = null ;

    try
    {
        chosen = JSON.parse( localStorage.getItem( ${ toScriptLiteral( storageKey ) } ) )?.text ;
    }
    catch
    {
        // Blocked, or not a setting : the default size.
    }

    const find = function ( text ) { return marks.find( function ( level ) { return level[ 0 ] === text ; } ) ; } ;

    const size = find( chosen ) ?? find( ${ toScriptLiteral( defaultText ) } ) ;

    if ( size[ 1 ] !== null )
    {
        const root = document.documentElement ;

        root.setAttribute( 'data-display-text' , size[ 1 ] ) ;
        root.style.setProperty( '--display-text' , String( size[ 0 ] / 100 ) ) ;
    }
})();
` ;
} ;

export default getDisplayScript ;
