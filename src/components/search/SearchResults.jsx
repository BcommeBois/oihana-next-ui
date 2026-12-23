'use client' ;

import { useEffect } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import SearchResult from './SearchResult' ;

import { resultId } from './useResultKeys' ;

const keyOf = ( { label , path } ) => JSON.stringify( [ path , label ] ) ;

/**
 * The results of a search : for each one its icon, its name, and where it is.
 *
 * A result with a `path` is a link, so a click with `cmd` or `ctrl` opens it in
 * a new tab. The focus stays in the field :
 * {@link module:components/search/useResultKeys} says which one is chosen, and
 * counts the results of every group as one list.
 *
 * @module components/search/SearchResults
 *
 * @typedef {Object} SearchResultItem
 * @property {React.ComponentType<{ size?: number }>} [Icon]
 * @property {string} label
 * @property {( event : MouseEvent ) => void} [onSelect] - What it does, for a result that is not a page.
 * @property {string[]} [parents] - Where it is, the outermost first.
 * @property {string} [path]
 *
 * @typedef {Object} SearchResultGroup
 * @property {string} id
 * @property {SearchResultItem[]} items
 * @property {string} [label] - Its title ; none for a group alone.
 *
 * @param {Object}              props
 * @param {number}              [props.activeIndex=-1] - The result chosen, counted over every group.
 * @param {string}              [props.className]
 * @param {SearchResultGroup[]} [props.groups]    - Results in groups, in place of `items`.
 * @param {string}              props.id          - The `listId` of `useResultKeys`.
 * @param {SearchResultItem[]}  [props.items]
 * @param {string}              props.label       - The name of the list.
 * @param {( index : number ) => void} [props.onActive] - The pointer is over a result.
 * @param {( event : MouseEvent , item : SearchResultItem ) => void} [props.onSelect] - A result is opened, before the page changes.
 * @param {boolean|Object}      [props.pendingIndicator=false] - The icon becomes a spinner while the page comes : `true`, or the props of `LinkPending`.
 *
 * @example
 * ```jsx
 * <SearchResults
 *     activeIndex = { activeIndex }
 *     id          = { listId }
 *     items       = { [ { label : 'Photo' , parents : [ 'Components' , 'Media' ] , path : '/components/photo' } ] }
 *     label       = "Pages"
 * />
 * ```
 */
const SearchResults =
({
    activeIndex = -1 ,
    className ,
    groups ,
    id ,
    items ,
    label ,
    onActive ,
    onSelect ,
    pendingIndicator = false ,
}) =>
{
    const sections = ( groups ?? [ { id : 'all' , items } ] ).filter( group => group?.items?.length > 0 ) ;

    const total = sections.reduce( ( sum , group ) => sum + group.items.length , 0 ) ;

    // What tells one list from another : a new search starts again from its top.
    const [ first ] = sections[ 0 ]?.items ?? [] ;

    useEffect( () =>
    {
        if ( first && activeIndex >= 0 )
        {
            document.getElementById( resultId( id , activeIndex ) )?.scrollIntoView( { block : 'nearest' } ) ;
        }
    }
    , [ activeIndex , first , id ] ) ;

    if ( total === 0 )
    {
        return null ;
    }

    let start = 0 ;

    return (
        <div
            aria-label = { label }
            className  = { cn( 'flex w-full flex-col gap-1' , className ) }
            id         = { id }
            role       = "listbox"
        >
            {
                sections.map( group =>
                {
                    const from = start ;

                    start += group.items.length ;

                    const titleId = `${ id }-group-${ group.id }` ;

                    const results = group.items.map( ( item , rank ) =>
                    {
                        const index = from + rank ;

                        return (
                            <SearchResult
                                active           = { index === activeIndex }
                                id               = { resultId( id , index ) }
                                item             = { item }
                                key              = { keyOf( item ) }
                                onActive         = { () => onActive?.( index ) }
                                onSelect         = { onSelect }
                                pendingIndicator = { pendingIndicator }
                            />
                        ) ;
                    } ) ;

                    if ( !group.label )
                    {
                        return results ;
                    }

                    return (
                        // biome-ignore lint/a11y/useSemanticElements: a group of options in a listbox — a fieldset has no place there
                        <div aria-labelledby={ titleId } className="flex flex-col gap-1" key={ group.id } role="group">
                            <span className="px-3 pt-2 text-xs font-semibold opacity-70" id={ titleId }>{ group.label }</span>
                            { results }
                        </div>
                    ) ;
                } )
            }
        </div>
    ) ;
} ;

SearchResults.displayName = 'SearchResults' ;

export default SearchResults ;
