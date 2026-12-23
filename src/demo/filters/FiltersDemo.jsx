'use client' ;

/**
 * FiltersDemo — three criteria of a filter bar.
 *
 *  - « Colour » — `OptionFilterPicker multiple` : a draft, « Apply (n) »,
 *    the values emitted in the options' order, a count caption ;
 *  - « Country » — `OptionFilterPicker`, single : a click applies and closes ;
 *    accents folded (`bresil` finds « Brésil ») ;
 *  - « Member » — `RemoteFilterPicker` : five counted buckets open it, typing
 *    searches a fake server of 240 members page by page, « the server fails »
 *    breaks the second page.
 *
 *  - « Status » — `ChecklistPanel` without a search (seven values one reads
 *    whole), each with the colour dot of its badge ;
 *  - « Label » — `ChecklistPanel` over 120 labels shown 25 at a time, and
 *    a « No label » value pinned under the list ;
 *  - « Size » — `ChecklistPanel` whose `header` (a fit) belongs to
 *    the same draft : « Clear » resets it, closing without applying forgets it.
 *
 *  - « Price » — `RangeFilterPanel`, one field, open bounds, `0` a real bound ;
 *  - « Format » — `RangeFilterPanel`, three fields of an image with units and
 *    decimals, `0` meaning « not filled in » ;
 *  - « Date » — `PeriodFilterPanel` : shortcuts, and « From » / « To » each
 *    optional ;
 *  - « Favourites » — a `toggle` : on or off, with no panel ;
 *  - « Sort » — `MenuFilterPanel` : a short menu with icons. A sort removes
 *    no row : it is not counted, and « clear all » leaves it.
 *
 * Each button is a `FilterTrigger` : it says whether its panel is open, and
 * shows its number of choices from two on. The texts of the « Date », « Price »
 * and « Format » chips come from `useFilterFormat`.
 *
 * Under the bar, one `FilterChip` per applied value — the label reopens the
 * criterion, the « × » clears it — and `ClearFiltersChip` from two on. The
 * `FilterSettingsButton` at the head of the bar hides criteria ; an applied one
 * stays visible (`resolveVisibleFilters`), and unticking it clears it.
 *
 * Each criterion names itself through `path` (`demo.filters.criteria.*`) and takes the
 * rest from `components.filter`. The line under the bar shows what each one
 * emitted.
 *
 * @module demo/filters/FiltersDemo
 */

import { useCallback , useRef , useState } from 'react' ;

import fastformat from 'vegas-js-core/src/strings/fastformat' ;

import { MdAspectRatio , MdBookmark , MdEvent , MdEuro , MdLabel , MdNorth , MdPalette , MdPeople , MdPublic , MdSortByAlpha , MdSouth , MdStar , MdStraighten , MdSwapVert } from 'react-icons/md' ;

import ChecklistPanel       from '@/components/filters/ChecklistPanel' ;
import ClearFiltersChip     from '@/components/filters/ClearFiltersChip' ;
import FilterChip           from '@/components/filters/FilterChip' ;
import FilterSettingsButton from '@/components/filters/FilterSettingsButton' ;
import FilterTrigger        from '@/components/filters/FilterTrigger' ;
import MenuFilterPanel      from '@/components/filters/MenuFilterPanel' ;
import OptionFilterPicker from '@/components/filters/OptionFilterPicker' ;
import PeriodFilterPanel  from '@/components/filters/PeriodFilterPanel' ;
import RangeFilterPanel   from '@/components/filters/RangeFilterPanel' ;
import RemoteFilterPicker from '@/components/filters/RemoteFilterPicker' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useFilterFormat from '@/components/filters/useFilterFormat' ;

import countActiveFilters from '@/helpers/filters/countActiveFilters' ;
import countFilterChoices from '@/helpers/filters/countFilterChoices' ;
import isFilterActive     from '@/helpers/filters/isFilterActive' ;

import { CHOICE , CHOICES , CUSTOM , MENU , PERIOD , RANGE , REMOTE , TOGGLE } from '@/helpers/filters/filterTypes' ;

import { resolveVisibleFilters } from '@/helpers/filters/hiddenFilters' ;

import niceCeil from '@/helpers/numbers/niceCeil' ;

/**
 * The fake colours, with how many items carry each. The last one has no name.
 * @type {Object[]}
 */
const COLOURS =
[
    { id : 'red'    , count : 1284 } ,
    { id : 'orange' , count : 932  } ,
    { id : 'yellow' , count : 611  } ,
    { id : 'green'  , count : 540  } ,
    { id : 'blue'   , count : 377  } ,
    { id : 'indigo' , count : 96   } ,
    { id : 'violet' , count : 41   } ,
    { id : 'x-17'   , count : 3    } ,
] ;

/**
 * The first names of the fake members.
 * @type {string[]}
 */
const FIRST_NAMES = [ 'Amélie' , 'Björn' , 'Chloé' , 'Dário' , 'Éloïse' , 'Noël' , 'Zoé' ] ;

/**
 * The fake member directory.
 * @type {Object[]}
 */
const MEMBERS = Array.from( { length : 240 } , ( _ , index ) => ( { _key : `m${ index + 1 }` , name : `${ FIRST_NAMES[ index % FIRST_NAMES.length ] } ${ index + 1 }` } ) ) ;

/**
 * The counted opening listing of « Member ».
 * @type {Object[]}
 */
const BUCKETS = MEMBERS.slice( 0 , 5 ).map( ( member , index ) => ( { value : member._key , label : member.name , count : 80 - index * 13 } ) ) ;

/**
 * The fake statuses, with the colour of their badge.
 * @type {Object[]}
 */
const STATUSES =
[
    { id : 'todo'      , count : 12 , color : '#94a3b8' } ,
    { id : 'doing'     , count : 48 , color : '#38bdf8' } ,
    { id : 'review'    , count : 31 , color : '#818cf8' } ,
    { id : 'done'      , count : 27 , color : '#34d399' } ,
    { id : 'blocked'   , count : 9  , color : '#f87171' } ,
    { id : 'paused'    , count : 5  , color : '#fbbf24' } ,
    { id : 'archived'  , count : 64 , color : '#a8a29e' } ,
] ;

/**
 * The fake labels : enough of them to be shown by slices.
 * @type {Object[]}
 */
const LABELS = Array.from( { length : 120 } , ( _ , index ) => ( { id : `l${ index + 1 }` , count : 500 - index * 4 } ) ) ;

/**
 * The value of « no label ».
 * @type {string}
 */
const NO_LABEL = 'none' ;

/**
 * The fake sizes.
 * @type {Object[]}
 */
const SIZES = [ 'XS' , 'S' , 'M' , 'L' , 'XL' ].map( ( name , index ) => ( { id : name.toLowerCase() , name , count : 20 + index * 7 } ) ) ;

/**
 * The default fit of « Size », and the three of them.
 */
const ANY  = 'any' ;
const FITS = [ ANY , 'slim' , 'loose' ] ;

/**
 * The highest fake price : the slider's ceiling is taken from it.
 * @type {number}
 */
const HIGHEST_PRICE = 4200.49 ;

/**
 * The fields of « Format », an image's : measures where 0 means « not filled in ».
 * @type {Object[]}
 */
const FORMAT_FIELDS =
[
    { id : 'width'  , unit : 'px' , max : 8000 , step : 10  , includeFloor : false , filled : 412 } ,
    { id : 'height' , unit : 'px' , max : 6000 , step : 10  , includeFloor : false , filled : 398 } ,
    { id : 'size'   , max : 25 , step : 0.1 , includeFloor : false , filled : 377 } ,
] ;

/**
 * The sorts, and the usual one.
 * @type {Object[]}
 */
const SORTS =
[
    { id : 'recent' , icon : MdSouth } ,
    { id : 'oldest' , icon : MdNorth } ,
    { id : 'name'   , icon : MdSortByAlpha } ,
] ;
const RECENT = 'recent' ;

/**
 * The prices are written in euros, with no cents.
 * @type {Intl.NumberFormatOptions}
 */
const EUROS = { style : 'currency' , currency : 'EUR' , maximumFractionDigits : 0 } ;

/**
 * How long the fake server takes, in milliseconds.
 * @type {number}
 */
const LATENCY = 500 ;

/** The same options, with their names. */
const named = ( options , names ) => options.map( option => ( { ...option , name : names[ option.id ] ?? null } ) ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.filters.criteria'] - Dot notation path to the demo locale.
 */
const FiltersDemo = ( { path = 'demo.filters.criteria' } ) =>
{
    const t = useI18n( path ) ;

    const colourOptions = named( COLOURS , t.colours ) ;
    const statusOptions = named( STATUSES , t.statuses ) ;
    const sortOptions   = named( SORTS , t.sorts ) ;

    const countries = t.countries.map( ( name , index ) => ( { id : `c${ index + 1 }` , name , count : 10 + ( ( index * 37 ) % 90 ) } ) ) ;
    const labels    = LABELS.map( ( label , index ) => ( { ...label , name : fastformat( t.label.item , index + 1 ) } ) ) ;

    const formatFields = FORMAT_FIELDS.map( ( { filled , ...field } ) => ( { unit : t.format.unit , ...field , label : t.format[ field.id ] , note : fastformat( t.format.note , filled ) } ) ) ;

    const colourRef  = useRef( null ) ;
    const countryRef = useRef( null ) ;
    const memberRef  = useRef( null ) ;

    const [ open    , setOpen    ] = useState( null ) ;
    const [ colours , setColours ] = useState( [] ) ;
    const [ country , setCountry ] = useState( null ) ;
    const [ member  , setMember  ] = useState( null ) ;
    const [ fail    , setFail    ] = useState( false ) ;

    const [ statuses , setStatuses ] = useState( [] ) ;
    const [ tags     , setTags     ] = useState( [] ) ;
    const [ sizes    , setSizes    ] = useState( [] ) ;
    const [ fit      , setFit      ] = useState( ANY ) ;
    const [ hidden   , setHidden   ] = useState( [] ) ;
    const [ price    , setPrice    ] = useState( null ) ;
    const [ format   , setFormat   ] = useState( {} ) ;
    const [ period   , setPeriod   ] = useState( { from : null , to : null } ) ;

    const priceRef  = useRef( null ) ;
    const formatRef = useRef( null ) ;
    const periodRef = useRef( null ) ;
    const [ draftFit , setDraftFit ] = useState( ANY ) ;

    const statusRef = useRef( null ) ;
    const labelRef  = useRef( null ) ;
    const sizeRef   = useRef( null ) ;
    const sortRef   = useRef( null ) ;

    const [ favourite , setFavourite ] = useState( false ) ;
    const [ sort      , setSort      ] = useState( RECENT ) ;

    const { formatPeriod , formatRange } = useFilterFormat() ;

    const failRef = useRef( fail ) ;
    failRef.current = fail ;

    const loader = useCallback( async ( { search , limit , offset } ) =>
    {
        await new Promise( resolve => setTimeout( resolve , LATENCY ) ) ;
        if ( failRef.current && offset > 0 ) { throw new Error( 'The server failed' ) ; }
        const query    = search.trim().toLowerCase() ;
        const matching = MEMBERS.filter( row => row.name.toLowerCase().includes( query ) ) ;
        return { result : matching.slice( offset , offset + limit ) , total : matching.length } ;
    } , [] ) ;

    const toggle = ( id ) => setOpen( current => ( current === id ? null : id ) ) ;
    const close  = () => setOpen( null ) ;

    // What clears each criterion : shared by its chips, « clear all » and the settings.
    const clearers =
    {
        colour  : () => setColours( [] ) ,
        country : () => setCountry( null ) ,
        member  : () => setMember( null ) ,
        status  : () => setStatuses( [] ) ,
        label   : () => setTags( [] ) ,
        size    : () => { setSizes( [] ) ; setFit( ANY ) ; } ,
        price   : () => setPrice( null ) ,
        format  : () => setFormat( {} ) ,
        period  : () => setPeriod( { from : null , to : null } ) ,
        favourite : () => setFavourite( false ) ,
        sort      : () => setSort( RECENT ) ,
    } ;

    const criteria =
    [
        { id : 'colour'    , type : CHOICES , label : t.colour.title    , icon : MdPalette     , ref : colourRef  , value : colours } ,
        { id : 'country'   , type : CHOICE  , label : t.country.title   , icon : MdPublic      , ref : countryRef , value : country } ,
        { id : 'member'    , type : REMOTE  , label : t.member.title    , icon : MdPeople      , ref : memberRef  , value : member } ,
        { id : 'status'    , type : CHOICES , label : t.status.title    , icon : MdBookmark    , ref : statusRef  , value : statuses } ,
        { id : 'label'     , type : CHOICES , label : t.label.title     , icon : MdLabel       , ref : labelRef   , value : tags } ,
        { id : 'price'     , type : RANGE   , label : t.price.title     , icon : MdEuro        , ref : priceRef   , value : { price } } ,
        { id : 'format'    , type : RANGE   , label : t.format.title    , icon : MdAspectRatio , ref : formatRef  , value : format } ,
        { id : 'period'    , type : PERIOD  , label : t.period.title    , icon : MdEvent       , ref : periodRef  , value : period } ,
        { id : 'size'      , type : CUSTOM  , label : t.size.title      , icon : MdStraighten  , ref : sizeRef    , value : fit === ANY ? sizes : [ ...sizes , fit ] } ,
        { id : 'favourite' , type : TOGGLE  , label : t.favourite.title , icon : MdStar        , value : favourite } ,
        { id : 'sort'      , type : MENU    , label : t.sort.title      , icon : MdSwapVert    , ref : sortRef    , value : sort , defaultValue : RECENT , counted : false } ,
    ] ;

    const active  = criteria.filter( isFilterActive ).map( item => item.id ) ;
    const visible = resolveVisibleFilters( { offered : criteria.map( item => item.id ) , hidden , active } ) ;

    const nameOf = ( list , id ) => list.find( item => item.id === id )?.name ?? id ;

    const chips =
    [
        ...colours.map( id => ( { key : `colour:${ id }` , label : nameOf( colourOptions , id ) , icon : MdPalette , onOpen : () => setOpen( 'colour' ) , onClear : () => setColours( list => list.filter( item => item !== id ) ) } ) ) ,
        ...( country ? [ { key : `country:${ country }` , label : nameOf( countries , country ) , icon : MdPublic , onOpen : () => setOpen( 'country' ) , onClear : clearers.country } ] : [] ) ,
        ...( member ? [ { key : `member:${ member }` , label : MEMBERS.find( item => item._key === member )?.name , icon : MdPeople , onOpen : () => setOpen( 'member' ) , onClear : clearers.member } ] : [] ) ,
        ...statuses.map( id => ( { key : `status:${ id }` , label : t.statuses[ id ] , color : STATUSES.find( item => item.id === id )?.color , count : STATUSES.find( item => item.id === id )?.count , onOpen : () => setOpen( 'status' ) , onClear : () => setStatuses( list => list.filter( item => item !== id ) ) } ) ) ,
        ...tags.map( id => ( { key : `label:${ id }` , label : id === NO_LABEL ? t.label.none : nameOf( labels , id ) , icon : MdLabel , onOpen : () => setOpen( 'label' ) , onClear : () => setTags( list => list.filter( item => item !== id ) ) } ) ) ,
        ...sizes.map( id => ( { key : `size:${ id }` , label : nameOf( SIZES , id ) , icon : MdStraighten , onOpen : () => setOpen( 'size' ) , onClear : () => setSizes( list => list.filter( item => item !== id ) ) } ) ) ,
        ...( price ? [ { key : 'price' , label : formatRange( price , { number : EUROS } ) , icon : MdEuro , onOpen : () => setOpen( 'price' ) , onClear : clearers.price } ] : [] ) ,
        ...formatFields.filter( field => format[ field.id ] ).map( field => ( { key : `format:${ field.id }` , label : `${ field.label } ${ formatRange( format[ field.id ] , { unit : field.unit } ) }` , icon : MdAspectRatio , onOpen : () => setOpen( 'format' ) , onClear : () => setFormat( ( { [ field.id ] : _ , ...rest } ) => rest ) } ) ) ,
        ...( period.from || period.to ? [ { key : 'period' , label : formatPeriod( period ) , icon : MdEvent , onOpen : () => setOpen( 'period' ) , onClear : clearers.period } ] : [] ) ,
        ...( fit !== ANY ? [ { key : `fit:${ fit }` , label : t.fits[ fit ] , icon : MdStraighten , onOpen : () => setOpen( 'size' ) , onClear : () => setFit( ANY ) } ] : [] ) ,
        ...( favourite ? [ { key : 'favourite' , label : t.favourite.title , icon : MdStar , onClear : clearers.favourite } ] : [] ) ,
        ...( sort !== RECENT ? [ { key : `sort:${ sort }` , label : t.sorts[ sort ] , icon : MdSwapVert , onOpen : () => setOpen( 'sort' ) , onClear : clearers.sort } ] : [] ) ,
    ] ;

    // A sort removes no row : « clear all » leaves it.
    const clearAll = () =>
    {
        for ( const { counted , id } of criteria )
        {
            if ( counted !== false )
            {
                clearers[ id ]() ;
            }
        }
    } ;

    return (
        <div className="card border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title">{ t.heading }</h2>

                <div className="flex flex-wrap items-center gap-2">
                    <FilterSettingsButton
                        active  = { active }
                        hidden  = { hidden }
                        options = { criteria }
                        onApply = { ( hiddenIds , clearedIds ) =>
                        {
                            setHidden( hiddenIds ) ;
                            for ( const id of clearedIds ) { clearers[ id ]?.() ; }
                        } }
                    />
                    { criteria.filter( item => visible.includes( item.id ) ).map( item => (
                        <FilterTrigger
                            key     = { item.id }
                            active  = { isFilterActive( item ) }
                            count   = { countFilterChoices( item ) }
                            icon    = { item.icon }
                            isOpen  = { open === item.id }
                            ref     = { item.ref }
                            toggle  = { item.type === TOGGLE }
                            onClick = { () => ( item.type === TOGGLE ? setFavourite( value => !value ) : toggle( item.id ) ) }
                        >
                            { item.label }
                        </FilterTrigger>
                    ) ) }
                </div>

                { chips.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                        { chips.map( chip => (
                            <FilterChip
                                key     = { chip.key }
                                color   = { chip.color }
                                count   = { chip.count }
                                icon    = { chip.icon }
                                onClear = { chip.onClear }
                                onOpen  = { chip.onOpen }
                            >
                                { chip.label }
                            </FilterChip>
                        ) ) }
                        <ClearFiltersChip
                            count   = { countActiveFilters( criteria ) }
                            onClick = { clearAll }
                        />
                    </div>
                ) }

                <label className="flex items-center gap-2 text-sm">
                    <input checked={ fail } className="toggle toggle-sm" onChange={ event => setFail( event.target.checked ) } type="checkbox" />
                    { t.fails }
                </label>

                <code className="rounded-box bg-base-200 p-2 text-xs">
                    { JSON.stringify( { colours , country , member , statuses , tags , sizes , fit , price , format , period , favourite , sort } ) }
                </code>

                <OptionFilterPicker
                    multiple
                    anchorRef    = { colourRef }
                    countCaption = { t.colour.count }
                    isOpen       = { open === 'colour' }
                    options      = { colourOptions }
                    path         = { `${ path }.colour` }
                    selectedIds  = { colours }
                    onApply      = { setColours }
                    onClose      = { close }
                />

                <OptionFilterPicker
                    anchorRef  = { countryRef }
                    isOpen     = { open === 'country' }
                    options    = { countries }
                    path       = { `${ path }.country` }
                    selectedId = { country }
                    onClose    = { close }
                    onSelect   = { setCountry }
                />

                <ChecklistPanel
                    anchorRef   = { statusRef }
                    isOpen      = { open === 'status' }
                    options     = { statusOptions }
                    panelHeight = { 360 }
                    path        = { `${ path }.status` }
                    selectedIds = { statuses }
                    showSearch  = { false }
                    onApply     = { setStatuses }
                    onClose     = { close }
                />

                <ChecklistPanel
                    anchorRef     = { labelRef }
                    extraOptions  = { [ { id : NO_LABEL , name : t.label.none , count : 17 } ] }
                    isOpen        = { open === 'label' }
                    listClassName = "md:max-h-64"
                    options       = { labels }
                    pageSize      = { 25 }
                    path          = { `${ path }.label` }
                    selectedIds   = { tags }
                    onApply       = { setTags }
                    onClose       = { close }
                />

                <ChecklistPanel
                    anchorRef     = { sizeRef }
                    extraDirty    = { draftFit !== ANY }
                    isOpen        = { open === 'size' }
                    listClassName = "md:max-h-56"
                    options       = { SIZES }
                    panelHeight   = { 460 }
                    path          = { `${ path }.size` }
                    selectedIds   = { sizes }
                    showSearch    = { false }
                    header        = {
                        <div className="flex flex-col gap-0.5 border-b border-base-300/60 p-2">
                            <p className="px-1 pb-1 text-xs font-medium text-base-content/50">{ t.size.fit }</p>
                            { FITS.map( id => (
                                <label key={ id } className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm hover:bg-base-200/50">
                                    <input
                                        checked   = { draftFit === id }
                                        className = "radio radio-sm radio-primary"
                                        name      = "demo-fit"
                                        type      = "radio"
                                        onChange  = { () => setDraftFit( id ) }
                                    />
                                    { t.fits[ id ] }
                                </label>
                            ) ) }
                        </div>
                    }
                    onApply       = { ids => { setSizes( ids ) ; setFit( draftFit ) ; } }
                    onClear       = { () => setDraftFit( ANY ) }
                    onClose       = { close }
                    onOpen        = { () => setDraftFit( fit ) }
                />

                <RangeFilterPanel
                    anchorRef = { priceRef }
                    fields    = { [ { id : 'price' , max : niceCeil( HIGHEST_PRICE ) , step : 50 } ] }
                    isOpen    = { open === 'price' }
                    path      = { `${ path }.price` }
                    selected  = { { price } }
                    onApply   = { ranges => setPrice( ranges.price ?? null ) }
                    onClose   = { close }
                />

                <RangeFilterPanel
                    anchorRef = { formatRef }
                    fields    = { formatFields }
                    isOpen    = { open === 'format' }
                    path      = { `${ path }.format` }
                    selected  = { format }
                    onApply   = { setFormat }
                    onClose   = { close }
                />

                <PeriodFilterPanel
                    anchorRef = { periodRef }
                    isOpen    = { open === 'period' }
                    selected  = { period }
                    onApply   = { setPeriod }
                    onClose   = { close }
                />

                <MenuFilterPanel
                    anchorRef  = { sortRef }
                    isOpen     = { open === 'sort' }
                    options    = { sortOptions }
                    selectedId = { sort }
                    title      = { t.sort.title }
                    onClose    = { close }
                    onSelect   = { setSort }
                />

                <RemoteFilterPicker
                    anchorRef  = { memberRef }
                    buckets    = { BUCKETS }
                    isOpen     = { open === 'member' }
                    loader     = { loader }
                    path       = { `${ path }.member` }
                    selectedId = { member }
                    onClose    = { close }
                    onSelect   = { setMember }
                />

            </div>
        </div>
    ) ;
} ;

FiltersDemo.displayName = 'FiltersDemo' ;

export default FiltersDemo ;
