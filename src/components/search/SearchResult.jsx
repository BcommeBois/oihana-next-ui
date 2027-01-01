'use client' ;

import NextLink from 'next/link' ;

import cn from '../../themes/helpers/cn' ;

import LinkPending , { pendingOptions } from '../links/LinkPending' ;

const ICON_SIZE = '1.25rem' ;

const PARENTS_SEPARATOR = ' › ' ;

/**
 * One result of {@link module:components/search/SearchResults} : a link when it
 * has a `path`, a button when it only has something to do.
 *
 * @module components/search/SearchResult
 *
 * @param {Object}   props
 * @param {boolean}  props.active
 * @param {string}   props.id
 * @param {import('./SearchResults').SearchResultItem} props.item
 * @param {Function} [props.onActive]
 * @param {Function} [props.onSelect]
 * @param {boolean|Object} [props.pendingIndicator=false]
 */
const SearchResult = ( { active , id , item , onActive , onSelect , pendingIndicator = false } ) =>
{
    const { Icon , label , parents , path } = item ;

    const icon    = Icon && <Icon aria-hidden size={ ICON_SIZE } /> ;
    const leading = path && pendingIndicator ? <LinkPending { ...pendingOptions( pendingIndicator ) }>{ icon }</LinkPending> : icon ;

    const content =
    (
        <>
            { leading && <span className="flex-none">{ leading }</span> }
            <span className="flex min-w-0 flex-col">
                <span className="wrap-break-word">{ label }</span>
                { parents?.length > 0 && (
                    <span className="wrap-break-word text-xs opacity-80">{ parents.join( PARENTS_SEPARATOR ) }</span>
                ) }
            </span>
        </>
    ) ;

    const shared =
    {
        'aria-selected' : active ,
        className       : cn
        (
            'flex w-full cursor-pointer items-center gap-3 rounded-field px-3 py-2 text-start text-sm text-base-content' ,
            active && 'bg-base-content/10' ,
        ) ,
        id ,
        onClick         : event =>
        {
            item.onSelect?.( event ) ;
            onSelect?.( event , item ) ;
        } ,
        onMouseMove     : active ? undefined : onActive ,
        role            : 'option' ,
        tabIndex        : -1 ,
    } ;

    return path
        ? <NextLink { ...shared } href={ path }>{ content }</NextLink>
        : <button { ...shared } type="button">{ content }</button> ;
} ;

SearchResult.displayName = 'SearchResult' ;

export default SearchResult ;
