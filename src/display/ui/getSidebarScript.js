import toScriptLiteral from '../../helpers/toScriptLiteral' ;

import { breakpoints , breakpointsKeys , LG , MD } from '../../themes/enums/breakpoints' ;

import { DRAWER , OPEN , RAIL , SIDEBAR_ATTRIBUTE , TABLET , WIDE } from './rail/sidebarState' ;

/**
 * The inline script that knows, before the first paint, whether the side menu is open or in
 * icons : the server knows neither the width of the screen nor what the device keeps. Without
 * it, the menu may change width while the page loads.
 *
 * To put in the `<head>` of the root layout, with the same settings as the `rail` of
 * {@link module:display/ui/Dashboard}. `<html>` needs `suppressHydrationWarning`.
 *
 * ⚠️ After {@link module:contexts/display/getDisplayScript}, when there is one : the size of the
 * texts says how much room is left for the menu.
 *
 * @module display/ui/getSidebarScript
 *
 * @param {Object} [options]
 * @param {'md'|'lg'|'xl'}  [options.breakpoint='md'] - Where the menu leaves the drawer.
 * @param {string}          [options.storageKey]      - Where the choice of the reader is kept.
 * @param {'lg'|'xl'|'2xl'} [options.wide='lg']       - Where the menu is open by default.
 *
 * @returns {string}
 *
 * @example
 * ```jsx
 * <script dangerouslySetInnerHTML={ { __html : getSidebarScript( { storageKey : 'my-app:sidebar:v1' } ) } } />
 * ```
 */
const getSidebarScript = ( { breakpoint , storageKey , wide } = {} ) =>
{
    const px = key => Number.parseFloat( breakpoints[ key ] ) ;

    const beside = px( breakpoint ) || px( MD ) ;
    const large  = px( wide ) || px( LG ) ;

    const key = toScriptLiteral( storageKey ?? '' ) ;

    return `
(function ()
{
    var kept = null ;

    try { kept = JSON.parse( localStorage.getItem( ${ key } ) ) ; } catch ( error ) {}

    var root  = document.documentElement ;
    var scale = Number( root.style?.getPropertyValue( '--display-text' ) ) || 1 ;
    var steps = ${ toScriptLiteral( breakpointsKeys.map( px ) ) } ;
    var need  = ${ beside } * scale ;
    var step  = scale > 1 ? steps.find( function ( width ) { return width >= need ; } ) || steps[ steps.length - 1 ] : ${ beside } ;
    var isMin = function ( width ) { return matchMedia( '(min-width: ' + width + 'px)' ).matches ; } ;

    var zone   = !isMin( step ) ? '${ DRAWER }' : isMin( ${ large } * scale ) ? '${ WIDE }' : '${ TABLET }' ;
    var choice = kept ? kept[ zone ] : null ;

    if ( choice !== '${ OPEN }' && choice !== '${ RAIL }' )
    {
        choice = zone === '${ WIDE }' ? '${ OPEN }' : '${ RAIL }' ;
    }

    root.setAttribute( '${ SIDEBAR_ATTRIBUTE }' , zone === '${ DRAWER }' ? zone : choice ) ;
})();
` ;
} ;

export default getSidebarScript ;
