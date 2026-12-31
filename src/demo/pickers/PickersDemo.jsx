'use client' ;

/**
 * PickersDemo — `PickerTrigger`, the field that opens a list in a window, and
 * the windows : `OptionPickerModal` for options held in memory,
 * `PagedPickerModal` for a collection read page by page, `IconPickerModal` for an icon.
 *
 * @module demo/pickers/PickersDemo
 */

import { useCallback , useMemo , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdPersonSearch } from 'react-icons/md' ;

import Avatar            from '@/components/avatars/Avatar' ;
import Badge             from '@/components/Badge' ;
import Button            from '@/components/Button' ;
import IconTile          from '@/components/icons/IconTile' ;
import IconPickerModal   from '@/components/pickers/IconPickerModal' ;
import OptionPickerModal from '@/components/pickers/OptionPickerModal' ;
import PagedPickerModal  from '@/components/pickers/PagedPickerModal' ;
import PickerOption      from '@/components/pickers/PickerOption' ;
import PickerTrigger     from '@/components/pickers/PickerTrigger' ;
import SegmentedControl  from '@/components/SegmentedControl' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

import getChoiceCardClasses from '@/themes/components/choiceCard' ;

/**
 * The value of the pinned « none » option.
 * @type {string}
 */
const NONE = 'none' ;

/**
 * The cities : name, country, airport code (searched, never shown), capital.
 * The countries are named in the reader's language by `Intl.DisplayNames`.
 * @type {Array<[string, string, string, boolean]>}
 */
const CITIES =
[
    [ 'Zürich'      , 'CH' , 'ZRH' , false ] , [ 'Kraków'      , 'PL' , 'KRK' , false ] ,
    [ 'Málaga'      , 'ES' , 'AGP' , false ] , [ 'São Paulo'   , 'BR' , 'GRU' , false ] ,
    [ 'Besançon'    , 'FR' , 'BSN' , false ] , [ 'Reykjavík'   , 'IS' , 'KEF' , true  ] ,
    [ 'Genève'      , 'CH' , 'GVA' , false ] , [ 'Montréal'    , 'CA' , 'YUL' , false ] ,
    [ 'Bogotá'      , 'CO' , 'BOG' , true  ] , [ 'Łódź'        , 'PL' , 'LCJ' , false ] ,
    [ 'Köln'        , 'DE' , 'CGN' , false ] , [ 'Göteborg'    , 'SE' , 'GOT' , false ] ,
    [ 'Brasília'    , 'BR' , 'BSB' , true  ] , [ 'Asunción'    , 'PY' , 'ASU' , true  ] ,
    [ 'Dubrovnik'   , 'HR' , 'DBV' , false ] , [ 'Porto'       , 'PT' , 'OPO' , false ] ,
    [ 'Nîmes'       , 'FR' , 'FNI' , false ] , [ 'Québec'      , 'CA' , 'YQB' , false ] ,
    [ 'Tromsø'      , 'NO' , 'TOS' , false ] , [ 'Mérida'      , 'MX' , 'MID' , false ] ,
    [ 'Ljubljana'   , 'SI' , 'LJU' , true  ] , [ 'Plzeň'       , 'CZ' , 'PRG' , false ] ,
    [ 'Tórshavn'    , 'FO' , 'FAE' , true  ] , [ 'Hà Nội'      , 'VN' , 'HAN' , true  ] ,
    [ 'Düsseldorf'  , 'DE' , 'DUS' , false ] , [ 'Córdoba'     , 'AR' , 'COR' , false ] ,
    [ 'Chișinău'    , 'MD' , 'KIV' , true  ] , [ 'Nouméa'      , 'FR' , 'NOU' , false ] ,
    [ 'Ålesund'     , 'NO' , 'AES' , false ] , [ 'Luxembourg'  , 'LU' , 'LUX' , true  ] ,
] ;

/** The city shown alone, and its country. */
const ALONE = { country : 'IS' , name : 'Reykjavík' } ;

const FIRST_NAMES = [ 'Amélie' , 'Björn' , 'Chloé' , 'Dário' , 'Éloïse' , 'Noël' , 'Zoé' ] ;
const TEAMS       = [ 'Alpha' , 'Beta' , 'Gamma' , 'Delta' ] ;

/**
 * The fake member directory.
 * @type {Object[]}
 */
const MEMBERS = Array.from( { length : 240 } , ( _ , index ) => (
{
    _key : `m${ index + 1 }` ,
    name : `${ FIRST_NAMES[ index % FIRST_NAMES.length ] } ${ index + 1 }` ,
    team : TEAMS[ index % TEAMS.length ] ,
} ) ) ;

/**
 * The families of icons proposed, each loaded when it is looked at.
 * @type {import('@/components/pickers/IconPickerModal').IconFamilyChoice[]}
 */
const ICON_FAMILIES =
[
    { id : 'lu' , label : 'Lucide'   , load : () => import( 'react-icons/lu' ) } ,
    { id : 'md' , label : 'Material' , load : () => import( 'react-icons/md' ) } ,
] ;

/** More than three : they unfold under the search. */
const MORE_ICON_FAMILIES =
[
    ...ICON_FAMILIES ,
    { id : 'tb'  , label : 'Tabler'    , load : () => import( 'react-icons/tb' ) } ,
    { id : 'hi2' , label : 'Heroicons' , load : () => import( 'react-icons/hi2' ) } ,
    { id : 'bs'  , label : 'Bootstrap' , load : () => import( 'react-icons/bs' ) } ,
    { id : 'ri'  , label : 'Remix'     , load : () => import( 'react-icons/ri' ) } ,
] ;

const TILE_COLORS = [ '#2563eb' , '#15803d' , '#facc15' ] ;

/**
 * How long the fake server takes, in milliseconds.
 * @type {number}
 */
const LATENCY = 500 ;

/**
 * The initials of a name, for the avatar.
 *
 * @param {string} [name]
 * @returns {string}
 */
const initialsOf = ( name = '' ) => name.split( /\s+/ ).slice( 0 , 2 ).map( word => word.charAt( 0 ) ).join( '' ).toUpperCase() ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.forms.pickers'] - Dot notation path to the demo locale.
 */
const PickersDemo = ( { path = 'demo.forms.pickers' } ) =>
{
    const t = useI18n( path ) ;

    const { capital , cards , city : town , icon : drawing , member : person } = t ;

    const { locale } = useNumberFormat() ;

    const countries = useMemo( () => new Intl.DisplayNames( [ locale ] , { type : 'region' } ) , [ locale ] ) ;

    const [ picking  , setPicking  ] = useState( null ) ;
    const [ city     , setCity     ] = useState( NONE ) ;
    const [ member   , setMember   ] = useState( MEMBERS[ 0 ] ) ;
    const [ fail     , setFail     ] = useState( false ) ;
    const [ icon     , setIcon     ] = useState( null ) ;
    const [ families , setFamilies ] = useState( MORE_ICON_FAMILIES ) ;
    const [ checked  , setChecked  ] = useState( 'radio' ) ;
    const [ ticked   , setTicked   ] = useState( true ) ;

    const failRef = useRef( fail ) ;
    failRef.current = fail ;

    const loader = useCallback( async ( { search , limit , offset } ) =>
    {
        await new Promise( resolve => setTimeout( resolve , LATENCY ) ) ;

        if ( failRef.current && offset > 0 )
        {
            throw new Error( 'The server failed' ) ;
        }

        const query    = search.trim().toLowerCase() ;
        const matching = MEMBERS.filter( row => row.name.toLowerCase().includes( query ) ) ;
        return { result : matching.slice( offset , offset + limit ) , total : matching.length } ;
    } , [] ) ;

    const badge = <Badge color="info" size="xs" style="soft">{ capital }</Badge> ;

    const cities = CITIES.map( ( [ name , code , airport , isCapital ] ) =>
    {
        const country = countries.of( code ) ;

        return {
            badges   : isCapital ? badge : undefined ,
            note     : isCapital ? capital : undefined ,
            search   : `${ name } ${ country } ${ airport }` ,
            subtitle : country ,
            title    : name ,
            value    : airport ,
        } ;
    } ) ;

    const picked = cities.find( option => option.value === city ) ;

    const team = row => ( row ? format( person.team , row.team ) : undefined ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ town.text } title={ town.title }>

                <PickerTrigger
                    badges      = { picked?.badges }
                    label       = { town.label }
                    note        = { picked?.note }
                    placeholder = { town.placeholder }
                    subtitle    = { picked?.subtitle }
                    title       = { picked?.title }
                    onOpen      = { () => setPicking( 'city' ) }
                />

            </ExampleCard>

            <ExampleCard text={ person.text } title={ person.title }>

                <label className="flex items-center gap-2 text-sm">
                    <input checked={ fail } className="toggle toggle-sm" onChange={ event => setFail( event.target.checked ) } type="checkbox" />
                    { person.fail }
                </label>

                <PickerTrigger
                    label       = { person.label }
                    placeholder = { person.nobody }
                    subtitle    = { team( member ) }
                    title       = { member?.name }
                    onOpen      = { () => setPicking( 'member' ) }
                />

                <PickerTrigger
                    clickable
                    changeLabel = { person.change }
                    icon        = { MdPersonSearch }
                    label       = { person.whole }
                    placeholder = { person.which }
                    subtitle    = { team( member ) }
                    title       = { member?.name }
                    onOpen      = { () => setPicking( 'member' ) }
                />

                <PickerTrigger
                    disabled
                    label       = { person.district }
                    placeholder = { person.first }
                    onOpen      = { () => {} }
                />

            </ExampleCard>

            <ExampleCard text={ drawing.text } title={ drawing.title }>

                <SegmentedControl
                    ariaLabel = { drawing.families }
                    items     = { [ ICON_FAMILIES , MORE_ICON_FAMILIES ].map( list => ( { key : list.length , label : format( drawing.count , list.length ) } ) ) }
                    onChange  = { count => setFamilies( count === ICON_FAMILIES.length ? ICON_FAMILIES : MORE_ICON_FAMILIES ) }
                    value     = { families.length }
                />

                <div className="flex flex-wrap items-center gap-4">

                    <Button color="primary" type="button" onClick={ () => setPicking( 'icon' ) }>{ icon ? drawing.change : drawing.choose }</Button>

                    { TILE_COLORS.map( color => <IconTile color={ color } key={ color } shape="squircle" size="xl" src={ icon?.src } /> ) }

                    <span className="text-sm text-base-content/70">{ icon?.name ?? drawing.none }</span>

                </div>

            </ExampleCard>

            <ExampleCard title={ cards.title }>

                <PickerOption
                    checked
                    badges   = { badge }
                    name     = "standalone"
                    note     = { cards.note }
                    subtitle = { countries.of( ALONE.country ) }
                    title    = { ALONE.name }
                    onSelect = { () => {} }
                />

                <div className="grid gap-2 sm:grid-cols-3">

                    <label className={ getChoiceCardClasses( { checked : checked === 'radio' , className : 'flex items-center gap-3 p-2 text-sm' } ) }>
                        <input checked={ checked === 'radio' } className="radio radio-sm" name="choice-card" onChange={ () => setChecked( 'radio' ) } type="radio" />
                        { cards.radio }
                    </label>

                    <label className={ getChoiceCardClasses( { checked : ticked , className : 'flex items-center gap-3 p-2 text-sm' } ) }>
                        <input checked={ ticked } className="checkbox checkbox-sm" onChange={ () => setTicked( value => !value ) } type="checkbox" />
                        { cards.checkbox }
                    </label>

                    <button
                        className = { getChoiceCardClasses( { checked : checked === 'button' , className : 'flex items-center gap-3 p-2 text-left text-sm' } ) }
                        type      = "button"
                        onClick   = { () => setChecked( 'button' ) }
                    >
                        { cards.button }
                    </button>

                    <button
                        disabled
                        className = { getChoiceCardClasses( { disabled : true , className : 'flex items-center gap-3 p-2 text-left text-sm' } ) }
                        type      = "button"
                    >
                        { cards.disabled }
                    </button>

                </div>

            </ExampleCard>

            { picking === 'city' && (
                <OptionPickerModal
                    name              = "demo-city"
                    options           = { cities }
                    pinned            = { [ { value : NONE , title : town.none , subtitle : town.noneText } ] }
                    searchPlaceholder = { town.search }
                    title             = { town.label }
                    value             = { city }
                    onClose           = { () => setPicking( null ) }
                    onSelect          = { setCity }
                />
            ) }

            { picking === 'icon' && (
                <IconPickerModal
                    clearLabel = { drawing.clear }
                    families   = { families.map( family => ( { ...family , description : drawing.about[ family.id ] } ) ) }
                    value      = { icon }
                    onClose    = { () => setPicking( null ) }
                    onSelect   = { setIcon }
                />
            ) }

            { picking === 'member' && (
                <PagedPickerModal
                    clearLabel     = { person.clear }
                    loader         = { loader }
                    placeholder    = { person.search }
                    renderAvatar   = { ( _row , title ) => (
                        <Avatar placeholder innerClassName="w-10 rounded-full bg-neutral text-neutral-content">
                            <span className="text-sm">{ initialsOf( title ) }</span>
                        </Avatar>
                    ) }
                    renderSubtitle = { team }
                    title          = { person.label }
                    value          = { member }
                    onClose        = { () => setPicking( null ) }
                    onSelect       = { setMember }
                />
            ) }

        </div>
    ) ;
} ;

PickersDemo.displayName = 'PickersDemo' ;

export default PickersDemo ;
