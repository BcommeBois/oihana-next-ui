'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import SearchPalette from '../../components/search/SearchPalette' ;

import useModal from '../../components/modals/hooks/useModal' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import isSamePage          from '../../contexts/navigation/helpers/isSamePage' ;
import useNavigation       from '../../contexts/navigation/useNavigation' ;
import useNavigationSearch from '../../contexts/navigation/useNavigationSearch' ;
import useRecentPages      from '../../contexts/navigation/useRecentPages' ;

import useApplePlatform from '../../hooks/useApplePlatform' ;
import useHotkeys       from '../../hooks/useHotkeys' ;

const PATH = 'components.navigationSearch' ;

const OPEN_DIALOG = 'dialog[open]' ;

/**
 * The dialog itself, mounted while it is open.
 */
const OpenPalette = ( { closeRef , onClearRecent , onClose , recent } ) =>
{
    const {
        clearRecent      = 'Clear' ,
        clearRecentTitle = 'Clear the last pages opened' ,
        recent           : recentLabel = 'Last pages opened' ,
    }
    = useI18n( PATH , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { pathname , pendingIndicator } = useNavigation() ;

    const { query , results , searching , setQuery } = useNavigationSearch( { alphabetical : true } ) ;

    const { close , modalRef } = useModal( { onClose , openOnMount : true } ) ;

    const [ openedOn ] = useState( pathname ) ;

    useEffect( () =>
    {
        closeRef.current = close ;
    }
    , [ close , closeRef ] ) ;

    // The page asked for is there — or another one, by the history of the browser.
    useEffect( () =>
    {
        if ( pathname !== openedOn )
        {
            close() ;
        }
    }
    , [ close , openedOn , pathname ] ) ;

    const showRecent = !searching && recent.length > 0 ;

    const groups = showRecent
                 ? [ { id : 'recent' , items : recent , label : recentLabel } ]
                 : [ { id : 'pages' , items : results } ] ;

    return (
        <SearchPalette
            action           = { showRecent ? { label : clearRecent , onClick : onClearRecent , title : clearRecentTitle } : undefined }
            closeOnSelect    = { !pendingIndicator }
            groups           = { groups }
            onQueryChange    = { setQuery }
            onSelect         = { ( _event , item ) => isSamePage( item.path , pathname ) && close() }
            path             = { PATH }
            pendingIndicator = { pendingIndicator }
            query            = { query }
            ref              = { modalRef }
        />
    ) ;
} ;

/**
 * NavigationPalette — finds a page of the menu from any page, with `⌘K` on a Mac
 * and `Ctrl+K` elsewhere : {@link module:components/search/SearchPalette} over
 * the menu of `useNavigation()`, as the application left it.
 *
 * Before a search it offers the last pages opened when `recentPages` says where
 * to keep them, the whole menu in alphabetical order otherwise. A button
 * forgets them.
 *
 * The keys do nothing over another dialog : what is being written there would be
 * left behind. `Dashboard` mounts it when `search.palette` is on.
 *
 * @module display/ui/NavigationPalette
 *
 * @param {Object}   props
 * @param {boolean}  props.open
 * @param {( open : boolean ) => void} props.onOpenChange
 * @param {{ max ?: number , owner ?: string , storageKey ?: string }} [props.recentPages] - See {@link module:contexts/navigation/useRecentPages}.
 *
 * @example
 * ```jsx
 * const [ open , setOpen ] = useState( false ) ;
 *
 * return (
 *     <>
 *         <NavigationSearchButton onClick={ () => setOpen( true ) } />
 *         <NavigationPalette onOpenChange={ setOpen } open={ open } />
 *     </>
 * ) ;
 * ```
 */
const NavigationPalette = ( { onOpenChange , open , recentPages } ) =>
{
    const apple = useApplePlatform() ;

    const { clear , pages : recent } = useRecentPages( recentPages ) ;

    const closeRef = useRef( null ) ;

    const toggle = event =>
    {
        // Keys held down open it once.
        if ( event.repeat )
        {
            return ;
        }

        if ( open )
        {
            closeRef.current?.() ;
        }
        else if ( !document.querySelector( OPEN_DIALOG ) )
        {
            onOpenChange( true ) ;
        }
    } ;

    // On a Mac, Ctrl+K belongs to the text fields : it cuts the end of the line.
    useHotkeys( { [ apple ? 'meta+k' : 'ctrl+k' ] : toggle } ) ;

    return open ? <OpenPalette closeRef={ closeRef } onClearRecent={ clear } onClose={ () => onOpenChange( false ) } recent={ recent } /> : null ;
} ;

NavigationPalette.displayName = 'NavigationPalette' ;

export default NavigationPalette ;
