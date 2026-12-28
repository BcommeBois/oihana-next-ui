import { DRAWER , OPEN , RAIL , SIDEBAR_ATTRIBUTE , TABLET , WIDE , sidebarQueries } from './rail/sidebarState' ;

/**
 * The inline script that knows, before the first paint, whether the side menu is open or in
 * icons : the server knows neither the width of the screen nor what the device keeps. Without
 * it, the menu may change width while the page loads.
 *
 * To put in the `<head>` of the root layout, with the same settings as the `rail` of
 * {@link module:display/ui/Dashboard}. `<html>` needs `suppressHydrationWarning`.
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
    const { beside , large } = sidebarQueries( { breakpoint , wide } ) ;

    // A key that holds `</script>` would close the script.
    const key = JSON.stringify( storageKey ?? '' ).replaceAll( '<' , '\\u003c' ) ;

    return `
(function ()
{
    var kept = null ;

    try { kept = JSON.parse( localStorage.getItem( ${ key } ) ) ; } catch ( error ) {}

    var zone   = !matchMedia( '${ beside }' ).matches ? '${ DRAWER }' : matchMedia( '${ large }' ).matches ? '${ WIDE }' : '${ TABLET }' ;
    var choice = kept ? kept[ zone ] : null ;

    if ( choice !== '${ OPEN }' && choice !== '${ RAIL }' )
    {
        choice = zone === '${ WIDE }' ? '${ OPEN }' : '${ RAIL }' ;
    }

    document.documentElement.setAttribute( '${ SIDEBAR_ATTRIBUTE }' , zone === '${ DRAWER }' ? zone : choice ) ;
})();
` ;
} ;

export default getSidebarScript ;
