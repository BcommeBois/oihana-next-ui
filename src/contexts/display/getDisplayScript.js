/**
 * The startup script of the display settings : the page opens with the size of
 * text, the contrast and the movements the reader chose, rather than changing once React runs.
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

import { MORE_CONTRAST , NORMAL_CONTRAST } from './contrasts' ;
import { LESS_MOTION , MOTION_ATTRIBUTE } from './motion' ;
import { markOf , resolveDisplay }        from './textLevels' ;

import { MORE_CONTRAST_QUERY }  from '../../themes/helpers/prefersMoreContrast' ;
import { REDUCED_MOTION_QUERY } from '../../themes/helpers/prefersReducedMotion' ;

const getDisplayScript = options =>
{
    const { contrast , defaultText , levels , motion , storageKey } = resolveDisplay( options ) ;

    const contrastScript = !contrast ? '' : `
    const contrast = stored?.contrast ;

    if ( contrast === ${ toScriptLiteral( MORE_CONTRAST ) } || ( contrast !== ${ toScriptLiteral( NORMAL_CONTRAST ) } && window.matchMedia?.( ${ toScriptLiteral( MORE_CONTRAST_QUERY ) } ).matches ) )
    {
        root.setAttribute( 'data-display-contrast' , ${ toScriptLiteral( MORE_CONTRAST ) } ) ;
    }
` ;

    const motionScript = !motion ? '' : `
    if ( stored?.motion === ${ toScriptLiteral( LESS_MOTION ) } || window.matchMedia?.( ${ toScriptLiteral( REDUCED_MOTION_QUERY ) } ).matches )
    {
        root.setAttribute( ${ toScriptLiteral( MOTION_ATTRIBUTE ) } , ${ toScriptLiteral( LESS_MOTION ) } ) ;
    }
` ;

    return `
(function ()
{
    const marks = ${ toScriptLiteral( levels.map( level => [ level , markOf( level ) ] ) ) } ;

    const root = document.documentElement ;

    let stored = null ;

    try
    {
        stored = JSON.parse( localStorage.getItem( ${ toScriptLiteral( storageKey ) } ) ) ;
    }
    catch
    {
        // Blocked, or not a setting : the default ones.
    }

    const find = function ( text ) { return marks.find( function ( level ) { return level[ 0 ] === text ; } ) ; } ;

    const size = find( stored?.text ) ?? find( ${ toScriptLiteral( defaultText ) } ) ;

    if ( size[ 1 ] !== null )
    {
        root.setAttribute( 'data-display-text' , size[ 1 ] ) ;
        root.style.setProperty( '--display-text' , String( size[ 0 ] / 100 ) ) ;
    }
${ contrastScript }${ motionScript }})();
` ;
} ;

export default getDisplayScript ;
