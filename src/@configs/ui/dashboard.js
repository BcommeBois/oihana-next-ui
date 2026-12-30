/**
 * @typedef {'aside' | 'top'} DashboardLayout
 */

/**
 * @typedef {Object} DashboardConfig
 * @property {string} [breakpoint='lg'] - Responsive breakpoint for permanent sidebar.
 * @property {DashboardLayout} [layout='aside'] - Navbar layout mode.
 * @property {boolean|import('../../display/ui/Dashboard').DashboardRail} [rail=false] - A side menu that folds into icons.
 * @property {Object|boolean} [scrollReset] - How the shell scrolls back to the top on a route change — `{ behavior , disabled , ignore }`, or `false`.
 * @property {boolean|{ menu ?: boolean , palette ?: boolean }} [search=false] - Finding a page of the menu : a field above it, a dialog opened by `⌘K`.
 * @property {boolean} [skipLinks=true] - The links to the content and to the menu, first for the Tab key.
 * @property {SwipeConfig} [swipe] - Swipe gesture configuration for mobile drawer.
 * @property {string} [titleClassName] - Additional title class names for Navbar.
 */

/**
 * @type {DashboardConfig}
 */
const dashboard =
{
    breakpoint : 'lg' ,
    layout     : 'aside' , // aside | top

    // Which query parameters do NOT move the page. It belongs to the
    // application rather than to a page : the shell owns the scroll container,
    // so it is the only place that can know. `preview` is the lab's own — see
    // `ResetScrollDemo` on the pagination page.
    scrollReset :
    {
        ignore : [ 'preview' ] ,
    } ,

    search : { menu : true , palette : true } ,

    swipe      :
    {
        threshold         : 80 ,
        velocityThreshold : 0.5 ,
    } ,
}

export default dashboard ;