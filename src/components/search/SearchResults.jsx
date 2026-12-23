'use client' ;

import { useEffect , useRef } from 'react' ;

import NextLink from 'next/link' ;

import cn from '../../themes/helpers/cn' ;

import LinkPending , { pendingOptions } from '../links/LinkPending' ;

import { resultId } from './useResultKeys' ;

const ICON_SIZE = 20 ;

const PARENTS_SEPARATOR = ' › ' ;

/**
 * The results of a search for a page : its icon, its name, and where it is.
 *
 * Each result is a link, so a click with `cmd` or `ctrl` opens it in a new tab.
 * The focus stays in the field : {@link module:components/search/useResultKeys}
 * says which one is chosen.
 *
 * @module components/search/SearchResults
 *
 * @typedef {Object} SearchResult
 * @property {React.ComponentType<{ size?: number }>} [Icon]
 * @property {string} label
 * @property {string[]} [parents] - Where it is, the outermost first.
 * @property {string} path
 *
 * @param {Object}         props
 * @param {number}         [props.activeIndex=-1] - The result chosen.
 * @param {string}         [props.className]
 * @param {string}         props.id               - The `listId` of `useResultKeys`.
 * @param {SearchResult[]} [props.items]
 * @param {string}         props.label            - The name of the list.
 * @param {( index : number ) => void} [props.onActive] - The pointer is over a result.
 * @param {( event : MouseEvent , item : SearchResult ) => void} [props.onSelect] - A result is opened, before the page changes.
 * @param {boolean|Object} [props.pendingIndicator=false] - The icon becomes a spinner while the page comes : `true`, or the props of `LinkPending`.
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
    id ,
    items ,
    label : name ,
    onActive ,
    onSelect ,
    pendingIndicator = false ,
}) =>
{
    const listRef = useRef( null ) ;

    useEffect( () =>
    {
        if ( items?.length > activeIndex )
        {
            listRef.current?.children[ activeIndex ]?.scrollIntoView( { block : 'nearest' } ) ;
        }
    }
    , [ activeIndex , items ] ) ;

    if ( !items?.length )
    {
        return null ;
    }

    return (
        <div
            aria-label = { name }
            className  = { cn( 'flex w-full flex-col gap-1' , className ) }
            id         = { id }
            ref        = { listRef }
            role       = "listbox"
        >
            {
                items.map( ( item , index ) =>
                {
                    const { Icon , label , parents , path } = item ;

                    const active = index === activeIndex ;
                    const icon   = Icon && <Icon aria-hidden size={ ICON_SIZE } /> ;

                    return (
                        <NextLink
                            aria-selected = { active }
                            className     = { cn
                            (
                                'flex w-full items-center gap-3 rounded-field px-3 py-2 text-sm text-base-content' ,
                                active && 'bg-base-content/10' ,
                            )}
                            href          = { path }
                            id            = { resultId( id , index ) }
                            key           = { JSON.stringify( [ path , label ] ) }
                            onClick       = { event => onSelect?.( event , item ) }
                            onMouseMove   = { active ? undefined : () => onActive?.( index ) }
                            role          = "option"
                            tabIndex      = { -1 }
                        >
                            <span className="flex-none">
                                { pendingIndicator ? <LinkPending { ...pendingOptions( pendingIndicator ) }>{ icon }</LinkPending> : icon }
                            </span>
                            <span className="flex min-w-0 flex-col">
                                <span className="wrap-break-word">{ label }</span>
                                { parents?.length > 0 && (
                                    <span className="wrap-break-word text-xs opacity-70">{ parents.join( PARENTS_SEPARATOR ) }</span>
                                ) }
                            </span>
                        </NextLink>
                    ) ;
                } )
            }
        </div>
    ) ;
} ;

SearchResults.displayName = 'SearchResults' ;

export default SearchResults ;
