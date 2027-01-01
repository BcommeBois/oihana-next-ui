'use client' ;

import { useRef } from 'react' ;

import { MdClose as CloseIcon } from 'react-icons/md' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import isModifiedClick from '../../helpers/events/isModifiedClick' ;

import useMergeRefs from '../../hooks/useMergeRefs' ;

import Button      from '../Button' ;
import Kbd         from '../Kbd' ;
import InputSearch from '../inputs/InputSearch' ;
import Modal       from '../modals/Modal' ;

import SearchResults from './SearchResults' ;
import searchStatus  from './searchStatus' ;
import useResultKeys from './useResultKeys' ;

import cn                  from '../../themes/helpers/cn' ;
import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

const BOX_CLASS = 'flex flex-col overflow-hidden p-0' ;

/** The room around the dialog, from where it stops covering the screen. */
const BOX_ROOMS =
{
    sm    : 'sm:mt-[12dvh] sm:max-h-[70dvh]' ,
    md    : 'md:mt-[12dvh] md:max-h-[70dvh]' ,
    lg    : 'lg:mt-[12dvh] lg:max-h-[70dvh]' ,
    xl    : 'xl:mt-[12dvh] xl:max-h-[70dvh]' ,
    '2xl' : '2xl:mt-[12dvh] 2xl:max-h-[70dvh]' ,
} ;

const CONTENT_CLASS = 'flex h-auto min-h-0 flex-1 flex-col overflow-hidden p-0' ;

/**
 * SearchPalette — a dialog to go anywhere from the keyboard : a field, and what
 * it finds under it, in groups.
 *
 * 🔑 **It does not search.** The caller holds the query and gives the groups that
 * answer it — `rankMatches` for a list already in hand, an API for the rest, with
 * `busy` while it answers. {@link module:display/ui/NavigationPalette} is this
 * dialog over the menu of the application.
 *
 * A result with a `path` is a link ; one without does what its `onSelect` says.
 * Either way the dialog closes, except for a link opened in a new tab.
 *
 * Mount it to open it, with `useModal( { openOnMount : true , onClose } )` : it
 * then starts from an empty field each time.
 *
 * @module components/search/SearchPalette
 *
 * @param {Object}   props
 * @param {{ label : string , onClick : Function , title ?: string }} [props.action] - A button facing the title of the first group, for what is offered there : `title` is its full name for a screen reader, and holds the `label`. The focus then goes back to the field.
 * @param {boolean}  [props.busy=false]          - Results are on their way.
 * @param {boolean}  [props.closeOnSelect=true]  - `false` leaves the closing to the caller.
 * @param {import('./SearchResults').SearchResultGroup[]} [props.groups] - What is found, or what is offered before a search.
 * @param {string}   [props.label]               - The name of the dialog and of its field ; the i18n `label` by default.
 * @param {( event : Event ) => void} [props.onClose]
 * @param {( query : string ) => void} props.onQueryChange
 * @param {( event : MouseEvent , item : import('./SearchResults').SearchResultItem ) => void} [props.onSelect] - Not called for a new tab.
 * @param {string}   [props.path='components.searchPalette'] - i18n path the labels are read from.
 * @param {boolean|Object} [props.pendingIndicator=false] - See `SearchResults`. Only of use with `closeOnSelect={ false }`.
 * @param {string}   [props.placeholder]
 * @param {string}   props.query
 * @param {React.Ref<HTMLDialogElement>} [props.ref]
 *
 * @example
 * ```jsx
 * const { modalRef } = useModal( { onClose : unmount , openOnMount : true } ) ;
 *
 * const [ query , setQuery ] = useState( '' ) ;
 *
 * const groups =
 * [
 *     { id : 'pages'   , label : 'Pages'   , items : rankMatches( PAGES   , query ) } ,
 *     { id : 'actions' , label : 'Actions' , items : rankMatches( ACTIONS , query ) } ,
 * ] ;
 *
 * return <SearchPalette groups={ groups } onQueryChange={ setQuery } query={ query } ref={ modalRef } /> ;
 * ```
 */
const SearchPalette =
({
    action ,
    busy = false ,
    closeOnSelect = true ,
    groups = [] ,
    label : labelProp ,
    onClose ,
    onQueryChange ,
    onSelect ,
    path = 'components.searchPalette' ,
    pendingIndicator = false ,
    placeholder : placeholderProp ,
    query ,
    ref ,
}) =>
{
    const step = useScaledBreakpoint( 'sm' ) ;

    const {
        choose      = 'choose' ,
        clear       = 'Clear the search' ,
        close       = 'Close' ,
        closeKey    = 'close' ,
        count       = '{0} results' ,
        countOne    = 'One result' ,
        empty       = 'Nothing for “{0}”' ,
        escapeKey   = 'Esc' ,
        label       = 'Search' ,
        open        = 'open' ,
        placeholder = 'Search…' ,
        results     = 'Results' ,
    }
    = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const dialogRef = useRef( null ) ;
    const fieldRef  = useRef( null ) ;
    const mergedRef = useMergeRefs( dialogRef , ref ) ;

    const name  = labelProp ?? label ;
    const total = groups.reduce( ( sum , group ) => sum + ( group?.items?.length ?? 0 ) , 0 ) ;

    const { activeIndex , fieldProps , listId , onKeyDown , setActive } = useResultKeys( { count : total , resetKey : query } ) ;

    const closeDialog = () => dialogRef.current?.close() ;

    // The button may leave with what it acts on : the field takes the focus back.
    const handleAction = event =>
    {
        action.onClick( event ) ;
        setActive( 0 ) ;
        fieldRef.current?.focus() ;
    } ;

    const handleSelect = ( event , item ) =>
    {
        if ( item.path && isModifiedClick( event ) )
        {
            return ;
        }

        onSelect?.( event , item ) ;

        if ( closeOnSelect || !item.path )
        {
            closeDialog() ;
        }
    } ;

    const status = busy ? '' : searchStatus( { count , countOne , empty } , query , total ) ;

    return (
        <Modal
            ariaLabel            = { name }
            className            = "items-start"
            contentClassName     = { CONTENT_CLASS }
            fullScreenBreakpoint = "sm"
            maxWidth             = "max-w-xl"
            modalBoxClassName    = { cn( BOX_CLASS , BOX_ROOMS[ step ] ) }
            onClose              = { onClose }
            ref                  = { mergedRef }
            showFooter           = { false }
            showHeader           = { false }
        >
            <search className="flex w-full flex-none items-start gap-2 border-b border-base-300/60 p-3">
                <InputSearch
                    { ...fieldProps }
                    aria-label       = { name }
                    autoFocus
                    busy             = { busy }
                    className        = "min-w-0 flex-1"
                    clearLabel       = { clear }
                    onChange         = { onQueryChange }
                    onKeyDown        = { onKeyDown }
                    placeholder      = { placeholderProp ?? placeholder }
                    ref              = { fieldRef }
                    showClearButton
                    showSearchButton = { false }
                    value            = { query }
                />
                <Button
                    title      = { close }
                    icon       = { CloseIcon }
                    onClick    = { closeDialog }
                    shape      = "square"
                    style      = "ghost"
                />
            </search>

            <p className="sr-only" role="status">{ status }</p>

            <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
                { total > 0
                    ? <SearchResults
                        activeIndex      = { activeIndex }
                        groups           = { groups }
                        id               = { listId }
                        label            = { results }
                        onActive         = { setActive }
                        onSelect         = { handleSelect }
                        pendingIndicator = { pendingIndicator }
                      />
                    : status && <p aria-hidden className="wrap-break-word p-3 text-sm text-muted">{ status }</p> }
                { /* Beside the list, not in it : a listbox holds options only. */ }
                { action && total > 0 && (
                    <Button
                        className = "absolute end-3 top-3"
                        onClick   = { handleAction }
                        size      = "xs"
                        style     = "ghost"
                        title     = { action.title }
                    >
                        { action.label }
                    </Button>
                ) }
            </div>

            <div aria-hidden className="hidden flex-none items-center gap-4 border-t border-base-300/60 px-4 py-2 text-xs text-muted pointer-fine:flex">
                <span className="flex items-center gap-1"><Kbd size="xs">↑</Kbd><Kbd size="xs">↓</Kbd>{ choose }</span>
                <span className="flex items-center gap-1"><Kbd size="xs">↵</Kbd>{ open }</span>
                <span className="flex items-center gap-1"><Kbd size="xs">{ escapeKey }</Kbd>{ closeKey }</span>
            </div>
        </Modal>
    ) ;
} ;

SearchPalette.displayName = 'SearchPalette' ;

export default SearchPalette ;
