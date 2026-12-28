/**
 * Whether a tab holds other tabs.
 *
 * @module components/tabs/helpers/isTabGroup
 *
 * @param {import('../LinkTabs').LinkTab} tab
 * @returns {boolean}
 */
const isTabGroup = tab => Array.isArray( tab?.children ) && tab.children.length > 0 ;

export default isTabGroup ;
