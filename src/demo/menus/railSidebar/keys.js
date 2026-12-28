/**
 * What the device keeps for the preview of the folding side menu. Apart from the menu, whose
 * icons a server file has no use for.
 *
 * @module demo/menus/railSidebar/keys
 */

/** The settings chosen in the demo : the frame hears of them through the storage. */
export const SETTINGS_KEY = 'oihana-next-ui:lab:sidebar-preview' ;

/** What the reader does with the menu : its width, its groups. */
export const SIDEBAR_KEY    = `${ SETTINGS_KEY }:sidebar` ;
export const NAVIGATION_KEY = `${ SETTINGS_KEY }:nav` ;
