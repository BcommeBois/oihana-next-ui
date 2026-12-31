/** The longest name read from a row : beyond, it is its content rather than its name. */
export const MAX_LABEL = 80 ;

const isName = value => ( typeof value === 'string' && value.trim() !== '' ) || typeof value === 'number' ;

/**
 * The name a screen reader gives to a movable item : the one of `getItemLabel`, else
 * its `label`, `name` or `title`, else the text of its element.
 *
 * @param {*} item - The item.
 * @param {Object} [options]
 * @param {(item: *) => string} [options.getItemLabel] - The name of an item.
 * @param {() => (Element|null|undefined)} [options.getElement] - The element of the item, asked for its text when nothing else names it.
 *
 * @returns {string} The name, empty when there is none.
 *
 * @module helpers/drag/itemLabel
 *
 * @example
 * ```js
 * itemLabel( { id : 7 , title : 'Comet' } ) ; // 'Comet'
 * ```
 */
const itemLabel = ( item , { getItemLabel , getElement } = {} ) =>
{
    const name = [ getItemLabel?.( item ) , item?.label , item?.name , item?.title , item ].find( isName ) ;

    if ( name !== undefined )
    {
        return String( name ) ;
    }

    const element = getElement?.() ;
    // biome-ignore lint/performance/useDomNodeTextContent: `textContent` sticks the lines together, « CometDaft Punk »
    const text    = ( element?.innerText ?? element?.textContent ?? '' ).replace( /\s+/g , ' ' ).trim() ;

    return text.length > MAX_LABEL ? `${ text.slice( 0 , MAX_LABEL ).trimEnd() }…` : text ;
} ;

export default itemLabel ;
