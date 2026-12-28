import isTabGroup from './isTabGroup' ;

/**
 * The pages of a tab : itself, or all it holds at any depth.
 *
 * @param {Object} tab
 * @returns {Object[]}
 */
const pagesOf = tab => isTabGroup( tab )
    ? tab.children.flatMap( pagesOf )
    : tab && !Array.isArray( tab.children ) ? [ tab ] : [] ;

/**
 * The tabs of a bar laid out for a list : the pages that stand alone first,
 * then each group under its title. A list has one level of titles, so a section
 * of a group gives its pages to the group ; a group of one page is that page.
 *
 * @module components/tabs/helpers/splitTabs
 *
 * @param {Object[]} tabs - The tabs, already dressed.
 * @returns {{ groups : { id : string , label : React.ReactNode , pages : Object[] }[] , pages : Object[] , singles : Object[] }} `pages` keeps the order of the bar.
 *
 * @example
 * ```js
 * splitTabs( [ { id : 'home' , href : '/a' } , { id : 'reports' , label : 'Reports' , children : [ day , week ] } ] ) ;
 * // { pages : [ home , day , week ] , singles : [ home ] , groups : [ { id : 'reports' , label : 'Reports' , pages : [ day , week ] } ] }
 * ```
 */
const splitTabs = ( tabs ) =>
{
    const groups  = [] ;
    const singles = [] ;

    for ( const tab of tabs )
    {
        const pages = pagesOf( tab ) ;

        if ( isTabGroup( tab ) && pages.length > 1 )
        {
            groups.push( { id : tab.id , label : tab.label ?? tab.id , pages } ) ;
        }
        else
        {
            singles.push( ...pages ) ;
        }
    }

    return { groups , pages : tabs.flatMap( pagesOf ) , singles } ;
} ;

export default splitTabs ;
