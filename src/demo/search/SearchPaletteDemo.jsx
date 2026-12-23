'use client' ;

import { useEffect , useMemo , useState } from 'react' ;

import { MdAdd , MdArticle , MdDownload , MdLocationCity , MdPhotoCamera , MdSearch , MdShare , MdVideoLibrary } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import Button        from '@/components/Button' ;
import useModal      from '@/components/modals/hooks/useModal' ;
import SearchPalette from '@/components/search/SearchPalette' ;

import useI18n from '@/contexts/locale/useI18n' ;

import rankMatches from '@/helpers/search/rankMatches' ;

import useDebouncedValue from '@/hooks/useDebouncedValue' ;

const PAGES = Object.freeze(
[
    { id : 'photo'   , Icon : MdPhotoCamera  , path : '/components/photo'   } ,
    { id : 'players' , Icon : MdVideoLibrary , path : '/components/players' } ,
    { id : 'texts'   , Icon : MdArticle      , path : '/components/texts'   } ,
] ) ;

const ACTIONS = Object.freeze(
[
    { id : 'create' , Icon : MdAdd      } ,
    { id : 'export' , Icon : MdDownload } ,
    { id : 'share'  , Icon : MdShare    } ,
] ) ;

const CITIES = Object.freeze( [ 'Lisbon' , 'Kyoto' , 'Nairobi' , 'Montréal' , 'Photolivos' , 'Reykjavík' , 'São Paulo' , 'Zürich' ] ) ;

const DEBOUNCE_DELAY = 250 ;

const SERVICE_DELAY = 700 ;

/**
 * Stands for an API : answers after a while.
 *
 * @param {string} query
 * @returns {{ cancel : function(): void , done : Promise<Object[]> }}
 */
const findCities = query =>
{
    let timer ;

    const done = new Promise( resolve =>
    {
        timer = setTimeout( () => resolve( rankMatches( CITIES.map( label => ( { label } ) ) , query ) ) , SERVICE_DELAY ) ;
    } ) ;

    return { cancel : () => clearTimeout( timer ) , done } ;
} ;

/**
 * The palette, mounted while it is open.
 */
const DemoPalette = ( { onChoose , onClose , texts } ) =>
{
    const [ cities , setCities ] = useState( { items : [] , query : '' } ) ;
    const [ query  , setQuery  ] = useState( '' ) ;

    const { modalRef } = useModal( { onClose , openOnMount : true } ) ;

    const asked = useDebouncedValue( query.trim() , DEBOUNCE_DELAY ) ;

    useEffect( () =>
    {
        if ( asked === '' )
        {
            return undefined ;
        }

        const { cancel , done } = findCities( asked ) ;

        done.then( items => setCities( { items , query : asked } ) ) ;

        return cancel ;
    }
    , [ asked ] ) ;

    const searching = query.trim() !== '' ;

    const pages   = useMemo( () => PAGES.map( page => ( { ...page , ...texts.pages?.[ page.id ] } ) ) , [ texts ] ) ;
    const actions = ACTIONS.map( action => ( { ...action , ...texts.actions?.[ action.id ] , onSelect : () => onChoose( texts.actions?.[ action.id ]?.label ) } ) ) ;

    const found = searching ? cities.items.map( city => ( { ...city , Icon : MdLocationCity , onSelect : () => onChoose( city.label ) } ) ) : [] ;

    const groups =
    [
        { id : 'actions' , items : rankMatches( actions , query ) , label : texts.groups?.actions } ,
        { id : 'pages'   , items : rankMatches( pages   , query ) , label : texts.groups?.pages   } ,
        { id : 'cities'  , items : found                          , label : texts.groups?.cities  } ,
    ] ;

    return (
        <SearchPalette
            busy          = { searching && cities.query !== query.trim() }
            groups        = { groups }
            onQueryChange = { setQuery }
            query         = { query }
            ref           = { modalRef }
        />
    ) ;
} ;

/**
 * Search palette demo : pages and actions held by the page, cities given by a
 * service that takes its time.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.search.palette'] - Dot notation path to the demo locale.
 */
const SearchPaletteDemo = ( { path = 'demo.search.palette' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ chosen , setChosen ] = useState( null ) ;
    const [ open   , setOpen   ] = useState( false ) ;

    return (
        <Container className="flex flex-col items-start gap-6 bg-base-200/60 p-6 rounded-box" maxWidth="max-w-5xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <Button color="primary" icon={ MdSearch } onClick={ () => setOpen( true ) }>{ t.open }</Button>

            <p className="text-sm" role="status">{ chosen ? `${ t.chosen } ${ chosen }` : t.nothing }</p>

            { open && <DemoPalette onChoose={ setChosen } onClose={ () => setOpen( false ) } texts={ t } /> }

        </Container>
    ) ;
} ;

export default SearchPaletteDemo ;
