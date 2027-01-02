'use client' ;

/**
 * IconPickerModal — a window to choose an icon of `react-icons` : a search on top,
 * the themes beside the icons, the icon chosen at the bottom.
 *
 * ### The families are those of the application
 *
 * `families` says which ones are proposed, each with the `import` that brings it.
 * The library lists none : `react-icons` has 31, up to several megabytes each, and a
 * bundler would build them all. A family is loaded when it is looked at, whole :
 * `react-icons` gives one file per family.
 *
 * ### What it gives back
 *
 * The name of the icon, and its drawing. Keep the drawing (`src`, or `svg`) with your
 * data : to draw an icon from its name alone, the whole family would be loaded again.
 * `src` goes as it is to {@link module:components/icons/IconDrawing} and
 * {@link module:components/icons/IconTile}, which give it one colour.
 *
 * ### Solid and outline
 *
 * A family that draws its icons in the two shows each one once, with a choice of the
 * two. Its other cuts are not proposed : `Thin`, `Light`, `Bold` and `Duotone` of
 * Phosphor, `Sharp` of Ionicons, `Mini` of Heroicons, `TwoTone` of Ant Design.
 *
 * ### The search
 *
 * The names are English. `ICON_KEYWORDS` finds them from common words of the language
 * of the page, `keywords` adds yours.
 *
 * ### ⚠️ Licences
 *
 * Each family has its own. Some ask that their author be named (Font Awesome, Game
 * Icons), and the logos of Simple Icons are brands. See the page of `react-icons`.
 *
 * Mount it when it opens, unmount it in `onClose`, as the other windows of choice.
 *
 * @module components/pickers/IconPickerModal
 *
 * @example
 * ```jsx
 * const FAMILIES =
 * [
 *     { id : 'lu' , label : 'Lucide'   , load : () => import( 'react-icons/lu' ) } ,
 *     { id : 'md' , label : 'Material' , load : () => import( 'react-icons/md' ) } ,
 * ] ;
 *
 * <Button onClick={ () => setPicking( true ) }>
 *     <IconTile color="#2563eb" src={ icon?.src } />
 *     Choose an icon
 * </Button>
 *
 * { picking && (
 *     <IconPickerModal
 *         families = { FAMILIES }
 *         onClose  = { () => setPicking( false ) }
 *         onSelect = { setIcon }
 *         value    = { icon }
 *     />
 * ) }
 * ```
 *
 * @example Its own themes, beside those of the library
 * ```jsx
 * import { ICON_THEMES } from 'oihana-next-ui/helpers/icons/iconThemes' ;
 *
 * <IconPickerModal themes={ [ { id : 'boats' , label : 'Boats' , words : 'boat ship ferry sailboat anchor' } , ...ICON_THEMES ] } … />
 * ```
 */

import { useEffect , useId , useMemo , useRef , useState } from 'react' ;

import { LuLayoutGrid } from 'react-icons/lu' ;
import { MdClose , MdExpandMore , MdFavorite , MdFavoriteBorder } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button           from '../Button' ;
import SegmentedControl from '../SegmentedControl' ;
import IconDrawing      from '../icons/IconDrawing' ;
import InputSearch      from '../inputs/InputSearch' ;
import Modal            from '../modals/Modal' ;
import ModalFooter      from '../modals/ModalFooter' ;
import useModal         from '../modals/hooks/useModal' ;
import GroupBrowser     from '../panels/GroupBrowser' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import findIcons , { findThemeIcons } from '../../helpers/icons/findIcons' ;
import { ICON_KEYWORDS }              from '../../helpers/icons/iconKeywords' ;
import { ICON_THEMES }                from '../../helpers/icons/iconThemes' ;
import iconToSvg , { getSvgAddress }  from '../../helpers/icons/iconToSvg' ;
import readIconFamily , { getIconName , getIconStyle , OUTLINE , SOLID } from '../../helpers/icons/readIconFamily' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import cn             from '../../themes/helpers/cn' ;
import useFinePointer from '../../themes/hooks/useFinePointer' ;

import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import IconFamilyCards from './IconFamilyCards' ;
import IconGrid        from './IconGrid' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

/** The height of the icons, from where the dialog stops covering the screen. */
const BODY_HEIGHTS =
{
    md    : 'md:h-[60dvh] md:flex-none' ,
    lg    : 'lg:h-[60dvh] lg:flex-none' ,
    xl    : 'xl:h-[60dvh] xl:flex-none' ,
    '2xl' : '2xl:h-[60dvh] 2xl:flex-none' ,
} ;

/** The group of all the icons, before the themes. */
export const ALL_ICONS = '*' ;

/** Beyond this many families, one button unfolds them all. */
const MOST_BUTTONS = 3 ;

const FAILED = 'failed' ;

/** A style, shown by a heart drawn in it. The words are its name, and its tooltip. */
const styleItem = ( key , Icon , title ) => ( { key , label : <span className="flex px-3 py-2" title={ title }><Icon aria-hidden className="size-5" /></span> , title } ) ;

/**
 * @typedef {Object} IconFamilyChoice
 * @property {string}   id    - Kept with the icon chosen.
 * @property {string}   label
 * @property {string}   [description] - A few words under its name, when there are more than three families.
 * @property {() => Promise<Object>} load - `() => import( 'react-icons/lu' )`, or a promise of some of its components, under their own names.
 */

/**
 * @typedef {Object} PickedIcon
 * @property {string} family - The `id` of its family.
 * @property {string} name   - `LuHouse`
 * @property {string} src    - The drawing, as the address of an image.
 * @property {string} svg    - The drawing, as text.
 */

/**
 * @param {Object}             props
 * @param {string}             [props.clearLabel]  - When set, and while `value` holds an icon, a button beside it that selects `null`.
 * @param {IconFamilyChoice[]} props.families      - The families proposed : buttons up to three, beyond a button that unfolds them under the search. Two to four are easier to search in.
 * @param {Object<string, string>} [props.keywords] - Words one may type, and the English words of the icons they stand for : `{ caddie : 'cart basket' }`. They add to `ICON_KEYWORDS` ; the same word replaces it.
 * @param {() => void}         props.onClose       - Called once the window is closed : unmount it here.
 * @param {(icon: ?PickedIcon) => void} props.onSelect - Called with the icon chosen, or `null` from the `clearLabel` button.
 * @param {string}             [props.path='components.iconPicker'] - i18n path of the labels.
 * @param {string}             [props.placeholder] - The placeholder of the search.
 * @param {import('../../helpers/icons/iconThemes').IconTheme[]} [props.themes=ICON_THEMES] - The groups beside the icons. `[]` leaves « All » alone.
 * @param {React.ReactNode}    [props.title]
 * @param {?(PickedIcon|{ family : string , name : string })} [props.value] - The current icon.
 */
const IconPickerModal =
({
    clearLabel ,
    families = [] ,
    keywords ,
    onClose ,
    onSelect ,
    path     = 'components.iconPicker' ,
    placeholder ,
    themes   = ICON_THEMES ,
    title ,
    value ,
}) =>
{
    const step = useScaledBreakpoint( 'md' ) ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatNumber , locale } = useNumberFormat() ;

    const { close : closeModal , modalRef } = useModal( { openOnMount : true } ) ;

    const finePointer = useFinePointer() ;

    const [ draft    , setDraft    ] = useState( null ) ;
    const [ looked   , setLooked   ] = useState( value?.family ) ;
    const [ group    , setGroup    ] = useState( null ) ;
    const [ loaded   , setLoaded   ] = useState( {} ) ;
    const [ query    , setQuery    ] = useState( '' ) ;
    const [ unfolded , setUnfolded ] = useState( false ) ;
    const [ styles   , setStyles   ] = useState( {} ) ;

    const cardsId = useId() ;

    const contentRef = useRef( null ) ;
    const foldRef    = useRef( null ) ;
    const gridRef    = useRef( null ) ;
    const searchRef  = useRef( null ) ;

    // Not on a touch screen : its keyboard would cover the themes.
    useEffect( () =>
    {
        if ( finePointer )
        {
            searchRef.current?.focus() ;
        }
    } , [ finePointer ] ) ;

    // The family looked at, or the first one : the list may come later, or change.
    const familyId = ( families.find( ( { id } ) => id === looked ) ?? families[ 0 ] )?.id ;

    const state   = loaded[ familyId ] ;
    const failed  = state === FAILED ;
    const catalog = failed ? undefined : state ;

    // ----------------- the families

    // biome-ignore lint/correctness/useExhaustiveDependencies: `families` may be a new array at each render.
    useEffect( () =>
    {
        const family = families.find( ( { id } ) => id === familyId ) ;

        if ( state || !family )
        {
            return ;
        }

        let live = true ;

        const settle = result =>
        {
            if ( live )
            {
                setLoaded( before => ( { ...before , [ familyId ] : result } ) ) ;
            }
        } ;

        Promise.resolve().then( () => family.load() ).then( readIconFamily ).then( settle , () => settle( FAILED ) ) ;

        return () => { live = false ; } ;
    } , [ familyId , state ] ) ;

    const catalogOf = id => ( loaded[ id ] === FAILED ? undefined : loaded[ id ] ) ;

    const currentEntry = catalogOf( value?.family )?.byName.get( value?.name ) ;

    const styleOf = id =>
        styles[ id ]
        ?? ( id === value?.family && currentEntry ? getIconStyle( catalogOf( id ) , value?.name ) : null )
        ?? catalogOf( id )?.style
        ?? SOLID ;

    const style = styleOf( familyId ) ;

    // ----------------- the icons

    const byTheme = useMemo
    (
        () => new Map( catalog ? [ [ ALL_ICONS , catalog.entries ] , ...themes.map( ( { id , words } ) => [ id , findThemeIcons( catalog.entries , words ) ] ) ] : [] ) ,
        [ catalog , themes ] ,
    ) ;

    const searching = query.trim() !== '' ;

    const found = useMemo
    (
        () => ( catalog && searching ? findIcons( catalog.entries , query , { ...ICON_KEYWORDS[ locale?.slice( 0 , 2 ) ] , ...keywords } ) : [] ) ,
        [ catalog , keywords , locale , query , searching ] ,
    ) ;

    const countOf = id =>
    {
        const count = byTheme.get( id )?.length ;

        return { count : count === undefined ? undefined : formatNumber( count , { maximumFractionDigits : 0 } ) , muted : count === 0 } ;
    } ;

    const sections =
    [
        { id : 'all'    , groups : [ { icon : LuLayoutGrid , id : ALL_ICONS , label : labels.all ?? 'All' , ...countOf( ALL_ICONS ) } ] } ,
        { id : 'themes' , groups : themes.map( ( { icon , id , label } ) => ( { icon , id , label : label ?? labels.themes?.[ id ] ?? id , ...countOf( id ) } ) ) } ,
    ] ;

    // Another list starts at its top. The parent is the column of `GroupBrowser`, which scrolls.
    // biome-ignore lint/correctness/useExhaustiveDependencies: the list changes with the two.
    useEffect( () =>
    {
        contentRef.current?.parentElement?.scrollTo?.( { top : 0 } ) ;
    } , [ familyId , query ] ) ;

    // ----------------- the choice

    const closeNow = () =>
    {
        closeModal() ;
        onClose?.() ;
    } ;

    const choose = ( { entry , family } ) =>
    {
        const name = getIconName( entry , styleOf( family ) ) ;
        const svg  = iconToSvg( catalogOf( family ).icons[ name ] ) ;

        onSelect?.( { family , name , src : getSvgAddress( svg ) , svg } ) ;
        closeNow() ;
    } ;

    const clear = () =>
    {
        onSelect?.( null ) ;
        closeNow() ;
    } ;

    const changeStyle = next =>
    {
        setStyles( before => ( { ...before , [ familyId ] : next } ) ) ;

        // The current icon, in its other style, is another choice.
        if ( !draft && currentEntry && value?.family === familyId )
        {
            setDraft( { entry : currentEntry , family : familyId } ) ;
        }
    } ;

    // The button leaves with the message : the focus goes to the search.
    const retry = () =>
    {
        setLoaded( before => ( { ...before , [ familyId ] : undefined } ) ) ;
        searchRef.current?.focus() ;
    } ;

    const entryOf = key => catalog?.entries.find( entry => entry.key === key ) ;

    const selected = draft ?? ( currentEntry ? { entry : currentEntry , family : value?.family } : null ) ;

    const picked     = selected ? getIconName( selected.entry , styleOf( selected.family ) ) : value?.name ;
    const PickedIcon = selected ? catalogOf( selected.family ).icons[ draft ? picked : value?.name ] : null ;

    const pickedFamily = families.find( ( { id } ) => id === ( selected?.family ?? value?.family ) )?.label ;

    const preview = (
        <span className="flex w-72 min-w-0 max-w-full items-center gap-3 @sm:w-auto">
            <span className={ cn( 'flex size-11 shrink-0 items-center justify-center rounded-box' , picked ? 'bg-primary/10 text-base-content' : 'border border-dashed border-base-content/40' ) }>
                { PickedIcon ? <PickedIcon aria-hidden size="1.75rem" /> : <IconDrawing className="size-7" src={ value?.src } /> }
            </span>
            <span className="flex min-w-0 flex-col">
                <span className="truncate text-longer:whitespace-normal text-longer:wrap-break-word text-sm font-medium text-base-content first-letter:uppercase">{ selected?.entry.key ?? value?.name ?? labels.none ?? 'No icon chosen' }</span>
                { pickedFamily && <span className={ TRUNCATE_NAME }>{ pickedFamily }</span> }
            </span>
            { clearLabel && value && (
                <Button aria-label={ clearLabel } onClick={ clear } shape="circle" size="sm" style="ghost" title={ clearLabel } type="button">
                    <MdClose aria-hidden className="size-5" />
                </Button>
            ) }
        </span>
    ) ;

    // ----------------- the window

    const showIcons = id =>
    {
        if ( failed )
        {
            return (
                <div className="flex flex-col items-center gap-2 py-8 text-sm" role="alert">
                    <span className="text-error">{ labels.error ?? 'The icons could not be loaded.' }</span>
                    <Button onClick={ retry } size="sm" style="ghost" type="button">
                        { labels.retry ?? 'Retry' }
                    </Button>
                </div>
            ) ;
        }

        if ( familyId === undefined )
        {
            return <p className="py-8 text-center text-sm text-muted">{ labels.unknown ?? 'No icon to propose' }</p> ;
        }

        if ( !catalog )
        {
            return (
                <div aria-label={ labels.loading ?? 'Loading the icons' } className="flex justify-center py-8" role="status">
                    <span className="loading loading-spinner" />
                </div>
            ) ;
        }

        const entries = searching ? found : byTheme.get( id ) ?? [] ;

        const heading = searching ? query.trim() : sections.flatMap( ( { groups } ) => groups ).find( theme => theme.id === id )?.label ;

        const items = entries.map( entry => ( { Icon : catalog.icons[ getIconName( entry , style ) ] , key : entry.key , label : entry.key } ) ) ;

        return (
            <>
                <p aria-live="polite" className="flex items-baseline gap-2 px-0.5 pb-2 text-sm font-semibold">
                    <span className={ cn( 'min-w-0' , TRUNCATE_NAME ) }>{ heading }</span>
                    <span className="shrink-0 text-xs font-normal text-muted tabular-nums">{ formatNumber( items.length , { maximumFractionDigits : 0 } ) }</span>
                </p>

                { items.length === 0 ? (
                    <p className="py-8 text-center text-sm text-muted">
                        { searching ? format( labels.empty ?? 'No icon for “{0}”' , query.trim() ) : labels.nothing ?? 'No icon in this theme' }
                    </p>
                ) : (
                    <IconGrid
                        items    = { items }
                        key      = { `${ familyId } ${ id } ${ query }` }
                        label    = { labels.icons ?? 'Icons' }
                        onChoose = { key => choose( { entry : entryOf( key ) , family : familyId } ) }
                        onLeave  = { () => searchRef.current?.focus() }
                        onSelect = { key => setDraft( { entry : entryOf( key ) , family : familyId } ) }
                        ref      = { gridRef }
                        value    = { selected?.family === familyId ? selected.entry.key : null }
                    />
                ) }
            </>
        ) ;
    } ;

    const onSearchKeyDown = event =>
    {
        const first = gridRef.current?.querySelector( '[tabindex="0"]' ) ;

        if ( ( event.key === 'ArrowDown' || event.key === 'Enter' ) && first?.getClientRects().length > 0 )
        {
            event.preventDefault() ;
            first.focus() ;
        }
    } ;

    const familyLabel = labels.families ?? 'Icon family' ;

    // The focus comes back to the button : what is folded cannot keep it.
    const fold = () =>
    {
        setUnfolded( false ) ;
        foldRef.current?.focus() ;
    } ;

    // Escape folds the families, and leaves the window open.
    const onFoldKeyDown = event =>
    {
        if ( event.key === 'Escape' && unfolded )
        {
            event.preventDefault() ;
            event.stopPropagation() ;
            fold() ;
        }
    } ;

    const many       = families.length > MOST_BUTTONS ;
    const familyName = families.find( ( { id } ) => id === familyId )?.label ;

    return (
        <Modal
            closeTitle           = { labels.close ?? 'Close' }
            contentClassName     = "flex flex-col gap-3 overflow-y-hidden"
            fullScreenBreakpoint = "md"
            maxWidth             = "max-w-4xl"
            modalBoxClassName    = "px-2 sm:px-4"
            onClose              = { () => onClose?.() }
            portal               = { true }
            ref                  = { modalRef }
            title                = { title ?? labels.title ?? 'Choose an icon' }
            footerNode           = {
                <ModalFooter
                    agree         = { labels.choose ?? 'Choose' }
                    agreeDisabled = { !draft }
                    disagree      = { labels.cancel ?? 'Cancel' }
                    onAgree       = { () => choose( draft ) }
                    onDisagree    = { closeNow }
                    size          = "md"
                    start         = { preview }
                />
            }
        >
            <div className="flex flex-wrap items-center gap-2 sm:px-2">
                <InputSearch
                    className        = "min-w-48 flex-1"
                    onChange         = { setQuery }
                    onKeyDown        = { onSearchKeyDown }
                    placeholder      = { placeholder ?? labels.search ?? 'Search for an icon: house, truck…' }
                    ref              = { searchRef }
                    showClearButton
                    showSearchButton = { false }
                    value            = { query }
                />

                { /* Together : on a phone, both go under the search. */ }
                <div className="flex flex-wrap items-center gap-2 empty:hidden">
                    { many && (
                        <Button
                            aria-controls = { cardsId }
                            aria-expanded = { unfolded }
                            aria-label    = { format( labels.family ?? 'Family: {0}' , familyName ) }
                            onClick       = { () => setUnfolded( !unfolded ) }
                            onKeyDown     = { onFoldKeyDown }
                            ref           = { foldRef }
                            size          = "md"
                            type          = "button"
                        >
                            { familyName }
                            <MdExpandMore aria-hidden className={ cn( 'size-5 transition-transform motion-reduce:transition-none' , unfolded && 'rotate-180' ) } />
                        </Button>
                    ) }

                    { families.length > 1 && !many && (
                        <SegmentedControl
                            activeColor = "neutral"
                            ariaLabel   = { familyLabel }
                            items       = { families.map( ( { id , label } ) => ( { key : id , label } ) ) }
                            onChange    = { setLooked }
                            size        = "md"
                            value       = { familyId }
                        />
                    ) }

                    { catalog?.paired && (
                        <SegmentedControl
                            activeColor   = "neutral"
                            ariaLabel     = { labels.styles ?? 'Icon style' }
                            itemClassName = "px-0"
                            items         = { [ styleItem( SOLID , MdFavorite , labels.solid ?? 'Solid' ) , styleItem( OUTLINE , MdFavoriteBorder , labels.outline ?? 'Outline' ) ] }
                            onChange      = { changeStyle }
                            size          = "md"
                            value         = { style }
                        />
                    ) }
                </div>
            </div>

            <div className={ cn( 'flex min-h-0 flex-1 flex-col sm:px-2' , BODY_HEIGHTS[ step ] ) }>
                { many && (
                    // biome-ignore lint/a11y/noStaticElementInteractions: it listens to the keys of the buttons it holds.
                    <div className="shrink-0" onKeyDown={ onFoldKeyDown }>
                        <IconFamilyCards
                            families = { families }
                            id       = { cardsId }
                            label    = { familyLabel }
                            onSelect = { id => { setLooked( id ) ; fold() ; } }
                            open     = { unfolded }
                            value    = { familyId }
                        />
                    </div>
                ) }
                <GroupBrowser
                    align     = "end"
                    backLabel = { labels.back ?? 'All the themes' }
                    className = "h-auto flex-1"
                    fill
                    label     = { labels.groups ?? 'Themes' }
                    onChange  = { id => { setGroup( id ) ; setQuery( '' ) ; } }
                    searching = { searching }
                    sections  = { sections }
                    value     = { group }
                >
                    { id => <div ref={ contentRef }>{ showIcons( id ) }</div> }
                </GroupBrowser>
            </div>
        </Modal>
    ) ;
} ;

IconPickerModal.displayName = 'IconPickerModal' ;

export default IconPickerModal ;
