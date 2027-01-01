'use client' ;

import { useState } from 'react' ;

import cn from '../../../themes/helpers/cn' ;

import InputSearch   from '../../../components/inputs/InputSearch' ;
import SearchResults from '../../../components/search/SearchResults' ;
import searchStatus  from '../../../components/search/searchStatus' ;
import useResultKeys from '../../../components/search/useResultKeys' ;

import NO_LOCALE from '../../../contexts/locale/noLocale' ;
import useI18n   from '../../../contexts/locale/useI18n' ;

import isSamePage          from '../../../contexts/navigation/helpers/isSamePage' ;
import useNavigation       from '../../../contexts/navigation/useNavigation' ;
import useNavigationSearch from '../../../contexts/navigation/useNavigationSearch' ;

import isModifiedClick from '../../../helpers/events/isModifiedClick' ;

/**
 * A field that finds a page of the menu, over the menu itself.
 *
 * From the first letter, the pages found take the place of the menu, each with
 * the groups it sits under. The menu stays mounted behind : emptied — with
 * `Escape`, or the cross —, the field gives it back with the same groups open.
 *
 * `Sidebar` draws it when `search` is on ; see
 * {@link module:contexts/navigation/useNavigationSearch} for what is found.
 *
 * @module display/ui/navigation/NavigationSearch
 *
 * @param {Object}          props
 * @param {React.ReactNode} props.children    - The menu.
 * @param {string}          [props.className] - Classes of the part that scrolls.
 * @param {React.Ref}       [props.fieldRef]  - The field, to put the cursor in it.
 * @param {boolean}         [props.idle=false] - The field is out of sight : what was typed is dropped, and the menu is back.
 * @param {React.ReactNode} [props.leading]   - Drawn beside the field.
 * @param {React.Ref}       [props.listRef]   - The part that scrolls.
 * @param {Function}        [props.onAction]  - A page is opened : closes the drawer of a phone.
 * @param {Function}        [props.onLeave]   - `Escape` on an empty field.
 * @param {string}          [props.path='components.navigationSearch'] - The locale path of the labels.
 * @param {string}          [props.searchClassName] - Classes of the bar that holds the field.
 *
 * @example
 * ```jsx
 * <NavigationSearch onAction={ closeDrawer }>
 *     <Navigation onAction={ closeDrawer } />
 * </NavigationSearch>
 * ```
 */
const NavigationSearch =
({
    children ,
    className ,
    fieldRef ,
    idle = false ,
    leading ,
    listRef ,
    onAction ,
    onLeave ,
    path = 'components.navigationSearch' ,
    searchClassName ,
}) =>
{
    const {
        clear       = 'Clear the search' ,
        count       = '{0} pages found' ,
        countOne    = 'One page found' ,
        empty       = 'No page for “{0}”' ,
        label       = 'Find a page' ,
        placeholder = 'Find a page…' ,
        results     : resultsLabel = 'Pages found' ,
    }
    = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { pathname , pendingIndicator } = useNavigation() ;

    const { query , results , searching , setQuery } = useNavigationSearch() ;

    // Kept until the page is there, so that a slow one shows its spinner.
    const [ seenPathname , setSeenPathname ] = useState( pathname ) ;

    if ( seenPathname !== pathname )
    {
        setSeenPathname( pathname ) ;
        setQuery( '' ) ;
    }

    if ( idle && query !== '' )
    {
        setQuery( '' ) ;
    }

    const items = searching ? results : [] ;

    const { activeIndex , fieldProps , listId , onKeyDown , setActive } = useResultKeys
    ({
        count    : items.length ,
        onEscape : event =>
        {
            if ( query !== '' )
            {
                event.preventDefault() ;
                event.stopPropagation() ;
                setQuery( '' ) ;
            }
            else
            {
                onLeave?.( event ) ;
            }
        } ,
        resetKey : query ,
    }) ;

    const handleSelect = ( event , item ) =>
    {
        if ( isModifiedClick( event ) )
        {
            return ;
        }

        // The keyboard of a phone goes with the drawer.
        document.activeElement?.blur() ;

        if ( isSamePage( item.path , pathname ) )
        {
            setQuery( '' ) ;
        }

        onAction?.( event ) ;
    } ;

    const field =
    (
        <InputSearch
            { ...fieldProps }
            aria-label       = { label }
            clearLabel       = { clear }
            onChange         = { setQuery }
            onKeyDown        = { onKeyDown }
            placeholder      = { placeholder }
            ref              = { fieldRef }
            showClearButton
            showSearchButton = { false }
            value            = { query }
        />
    ) ;

    const status = searchStatus( { count , countOne , empty } , query , items.length ) ;

    return (
        <>
            <search className={ cn( 'w-full flex-none px-2 py-2' , searchClassName ) }>
                { leading ? <>{ leading }{ field }</> : field }
            </search>

            <p className="sr-only" role="status">{ status }</p>

            <div className={ className } ref={ listRef }>

                { searching && (
                    items.length > 0
                        ? <SearchResults
                            activeIndex      = { activeIndex }
                            className        = "p-2"
                            id               = { listId }
                            items            = { items }
                            label            = { resultsLabel }
                            onActive         = { setActive }
                            onSelect         = { handleSelect }
                            pendingIndicator = { pendingIndicator }
                          />
                        : <p aria-hidden className="wrap-break-word p-4 text-sm text-muted">{ status }</p>
                ) }

                <div className={ cn( searching && 'hidden' ) }>
                    { children }
                </div>

            </div>
        </>
    ) ;
} ;

NavigationSearch.displayName = 'NavigationSearch' ;

export default NavigationSearch ;
