/**
 * What the folding side menu shows, by width and by choice of the reader.
 *
 * @module display/ui/rail/sidebarState
 */

import { breakpoints , LG , MD } from '../../../themes/enums/breakpoints' ;

import scaleBreakpoint from '../../../themes/helpers/scaleBreakpoint' ;

/**
 * The attribute of `<html>` the styles of the menu read. Written before the first paint by
 * {@link module:display/ui/getSidebarScript}, then by {@link module:display/ui/RailSidebar}.
 */
export const SIDEBAR_ATTRIBUTE = 'data-sidebar' ;

/** The menu with its names. */
export const OPEN = 'open' ;

/** The menu in icons. */
export const RAIL = 'rail' ;

/** The menu behind its button, on a small screen. */
export const DRAWER = 'drawer' ;

/** The widths where the choice is kept : each has its own. */
export const TABLET = 'tablet' ;
export const WIDE   = 'wide' ;

/**
 * The two widths where the menu changes.
 *
 * @param {Object} [options]
 * @param {'md'|'lg'|'xl'}  [options.breakpoint='md'] - Where it leaves the drawer.
 * @param {number} [options.scale=1] - How much bigger the texts are. The menu leaves the drawer at a breakpoint, as the classes of the page do ; it opens at the exact width.
 * @param {'lg'|'xl'|'2xl'} [options.wide='lg']       - Where it is open by default.
 * @returns {{ beside : string , large : string }} Media queries.
 */
export const sidebarQueries = ( { breakpoint = MD , scale = 1 , wide = LG } = {} ) =>
( {
    beside : `(min-width: ${ breakpoints[ scaleBreakpoint( breakpoints[ breakpoint ] ? breakpoint : MD , scale ) ] })` ,
    large  : `(min-width: ${ Number.parseFloat( breakpoints[ wide ] ?? breakpoints[ LG ] ) * scale }px)` ,
} ) ;

/**
 * What the menu shows.
 *
 * @param {'drawer'|'tablet'|'wide'} zone
 * @param {{ tablet ?: string , wide ?: string }} [kept] - The choices of the reader.
 * @returns {'drawer'|'open'|'rail'}
 *
 * @example
 * ```js
 * resolveSidebarState( 'tablet' ) ;                      // 'rail'
 * resolveSidebarState( 'tablet' , { tablet : 'open' } ) ; // 'open'
 * ```
 */
export const resolveSidebarState = ( zone , kept ) =>
{
    if ( zone === DRAWER )
    {
        return DRAWER ;
    }

    const choice = kept?.[ zone ] ;

    return choice === OPEN || choice === RAIL ? choice : zone === WIDE ? OPEN : RAIL ;
} ;
