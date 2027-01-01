'use client' ;

import { useEffect , useId , useRef } from 'react' ;

import { flushSync } from 'react-dom' ;

import { usePathname } from 'next/navigation' ;

import { MdChevronLeft as EdgeIcon , MdMenu as ExpandIcon , MdMenuOpen as CollapseIcon , MdSearch as SearchIcon } from 'react-icons/md' ;

import format   from 'vegas-js-core/src/strings/fastformat' ;
import notEmpty from 'vegas-js-core/src/strings/notEmpty' ;

import cn from '../../themes/helpers/cn' ;

import prefersReducedMotion from '../../themes/helpers/prefersReducedMotion' ;

import FloatingTip from '../../components/FloatingTip' ;

import useConfig from '../../contexts/config/useConfig' ;
import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useNavigation from '../../contexts/navigation/useNavigation' ;

import { COLLAPSE } from '../../contexts/navigation/types' ;

import useScrollFade   from '../../hooks/useScrollFade' ;
import useSwipeToClose from '../../hooks/useSwipeToClose' ;

import NavigationSearch from './navigation/NavigationSearch' ;

import findActiveTrail from './rail/findActiveTrail' ;
import RailItems       from './rail/RailItems' ;
import { TIP_DELAY }   from './rail/RailLink' ;
import RailLogo        from './rail/RailLogo' ;
import RailPanel       from './rail/RailPanel' ;
import { RAIL }        from './rail/sidebarState' ;
import useRailPanel    from './rail/useRailPanel' ;
import useSidebarState from './rail/useSidebarState' ;
import useSlidingMark  from './rail/useSlidingMark' ;

import styles from './rail/styles/rail.module.css' ;

/** Milliseconds the menu takes to change width, and a group to open. Longer than their transitions. */
const MOVE_TIME  = 320 ;
const GROUP_TIME = 230 ;

/** Pixels kept free above and below the entry of the page, so that it is clear of the fade. */
const CLEAR = 48 ;

const ACTIVE = { line : styles.line , notch : styles.notch , pill : styles.pill } ;

/** A group is known by its id, or by its name when it has none. */
const groupId = ( { id , label } ) => notEmpty( id ) ? id : label ;

/**
 * Brings the entry of the page into the part of the list that shows, and moves nothing else.
 *
 * @param {?HTMLElement} list
 * @param {boolean} [smooth=false]
 */
const reveal = ( list , smooth = false ) =>
{
    const folded = document.documentElement.dataset.sidebar === RAIL ;
    const entry  = list?.querySelector( folded ? '[data-rail-mark]' : '[data-open-mark]' ) ;

    if ( !entry )
    {
        return ;
    }

    const { bottom , top } = entry.getBoundingClientRect() ;
    const box = list.getBoundingClientRect() ;

    const by = bottom > box.bottom - CLEAR ? bottom - box.bottom + CLEAR : Math.min( top - box.top - CLEAR , 0 ) ;

    if ( by !== 0 )
    {
        list.scrollBy( { behavior : smooth && !prefersReducedMotion() ? 'smooth' : 'instant' , top : by } ) ;
    }
} ;

/**
 * A side menu that folds into icons, for an application with many pages.
 *
 * Beside the page from `breakpoint` up : in icons on a tablet, open on a wide screen, and as the
 * reader last left it on each of the two. Under that width it is the drawer of a phone, never
 * folded. Folded, a group opens its pages in a panel beside its icon.
 *
 * {@link module:display/ui/Dashboard} draws it in place of the `Sidebar` when it is given `rail`.
 * To have the right width from the first paint, put {@link module:display/ui/getSidebarScript} in
 * the `<head>`, with the same settings.
 *
 * Its two widths are the CSS variables `--sidebar-width` (17rem) and `--rail-width` (4.75rem), and
 * replace the ones `ui.sidebar.className` may hold ; in the drawer, those still apply. The colour
 * the `notch` joins is `--rail-page`, `base-100` by default, and the one of the open page
 * `--rail-active` : by default `primary`, drawn towards the text for it to be read.
 *
 * @module display/ui/RailSidebar
 *
 * @param {Object} props
 * @param {'line'|'notch'|'pill'} [props.active='notch'] - How the open page is marked : cut out of the menu and joined to the page, a raised card, or a bar on the edge.
 * @param {'md'|'lg'|'xl'} [props.breakpoint='md'] - Width where the menu leaves the drawer.
 * @param {string}   [props.className]  - Additional class names.
 * @param {string}   [props.configPath='ui.sidebar'] - Config context path : `className`, `navigation`, `swipe` and `version.show` are read there, as by `Sidebar`.
 * @param {React.ComponentType<{ compact : boolean }>} [props.Logo] - The application's own logo, drawn twice : `compact` for the folded menu. Give the `id`s of an SVG a `useId`. Without it, `ui.logo` is used, whose `compact` holds the small images : `{ light , dark , containerClassName }`.
 * @param {Object}   [props.navigation] - `{ show , className }`, as for `Sidebar`.
 * @param {Function} [props.onAction]   - A page is chosen : closes the drawer.
 * @param {Function} [props.onVersion]  - What the version does when it is clicked. Without it, the version is a text.
 * @param {string}   [props.path='components.railSidebar'] - The locale path of the labels.
 * @param {boolean}  [props.search=false] - A field above the menu finds one of its pages. Folded, a magnifying glass opens the menu for the time of a search.
 * @param {string}   [props.storageKey] - Where the device keeps the choice of the reader. Without it, nothing is kept. Name it per application.
 * @param {Object}   [props.swipe]      - Swipe-to-close settings of the drawer.
 * @param {'edge'|'footer'} [props.toggle='footer'] - Where the button that folds is : beside the version, or astride the edge of the menu.
 * @param {Object}   [props.version]    - `{ show }`, as for `Sidebar`.
 * @param {'lg'|'xl'|'2xl'} [props.wide='lg'] - Width where the menu is open by default.
 *
 * @example
 * ```jsx
 * <Dashboard breakpoint="md" rail={ { storageKey : 'my-app:sidebar:v1' , onVersion : openAbout } }>
 *     { children }
 * </Dashboard>
 * ```
 */
const RailSidebar =
({
    active = 'notch' ,
    breakpoint ,
    className : classNameProp ,
    configPath = 'ui.sidebar' ,
    Logo ,
    navigation : navigationProp ,
    onAction ,
    onVersion ,
    path = 'components.railSidebar' ,
    search = false ,
    storageKey ,
    swipe : swipeProp ,
    toggle : place = 'footer' ,
    version : versionProp ,
    wide ,
}) =>
{
    const {
        className  = classNameProp ,
        navigation : navigationConfig = navigationProp ,
        swipe      = swipeProp ,
        version    : versionConfig = versionProp ,
    }
    = useConfig( configPath ) ?? {} ;

    const { show : showVersion = true , version } = useConfig( 'ui.version' ) ?? {} ;

    const {
        collapse : collapseLabel = 'Collapse menu' ,
        expand   : expandLabel   = 'Expand menu' ,
        home     : homeLabel     = 'Home page' ,
        label    = 'Main menu' ,
        version  : versionLabel  = 'Version {0}' ,
    }
    = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { label : searchLabel = 'Find a page' } = useI18n( 'components.navigationSearch' , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { activePath , getCollapseOpen , navigation , pendingIndicator , setCollapse } = useNavigation() ;

    const pathname = usePathname() ;

    const { giveBack , lend , lent , state , toggle } = useSidebarState( { breakpoint , storageKey , wide } ) ;

    const folded = state === RAIL ;

    const fieldRef  = useRef( null ) ;
    const glassRef  = useRef( null ) ;
    const listRef   = useRef( null ) ;
    const moveTimer = useRef( 0 ) ;
    const sideRef   = useRef( null ) ;

    const panelId = useId() ;

    const panel = useRailPanel( folded ) ;

    useSwipeToClose( sideRef , onAction , { ...swipe , direction : 'left' } ) ;

    useScrollFade( listRef , { axis : 'y' , content : true } ) ;

    useSlidingMark( sideRef , listRef , state ) ;

    // The width moves when the reader asks for it only : never at the first display, nor with the window.
    const animate = () =>
    {
        clearTimeout( moveTimer.current ) ;

        sideRef.current?.setAttribute( 'data-moving' , '' ) ;

        moveTimer.current = setTimeout( () => sideRef.current?.removeAttribute( 'data-moving' ) , MOVE_TIME ) ;
    } ;

    const fold = () =>
    {
        animate() ;
        toggle() ;
    } ;

    const openForSearch = () =>
    {
        animate() ;
        flushSync( lend ) ;
        fieldRef.current?.focus( { preventScroll : true } ) ;
    } ;

    const foldAgain = () =>
    {
        animate() ;
        giveBack() ;
    } ;

    const leaveSearch = () =>
    {
        if ( lent )
        {
            flushSync( foldAgain ) ;
            glassRef.current?.focus( { preventScroll : true } ) ;
        }
    } ;

    const handleSelect = event =>
    {
        panel.close() ;

        if ( lent )
        {
            foldAgain() ;
        }

        onAction?.( event ) ;
    } ;

    // The drawer closes on every change of page, whatever made it.
    // biome-ignore lint/correctness/useExhaustiveDependencies: the path is what the effect waits for.
    useEffect( () =>
    {
        onAction?.() ;
    }
    , [ pathname , onAction ] ) ;

    // At the first display, once the groups left open are known. From then on, they open little by little.
    useEffect( () =>
    {
        const frame = requestAnimationFrame( () =>
        {
            reveal( listRef.current ) ;
            sideRef.current?.setAttribute( 'data-live' , '' ) ;
        } ) ;

        return () =>
        {
            cancelAnimationFrame( frame ) ;
            clearTimeout( moveTimer.current ) ;
        } ;
    }
    , [] ) ;

    useEffect( () => { if ( state ) { reveal( listRef.current ) ; } } , [ state ] ) ;

    // After a change of page, when its groups are done opening.
    const seenPath = useRef( activePath ) ;

    useEffect( () =>
    {
        if ( seenPath.current === activePath )
        {
            return undefined ;
        }

        seenPath.current = activePath ;

        const timer = setTimeout( () => reveal( listRef.current , true ) , GROUP_TIME ) ;

        return () => clearTimeout( timer ) ;
    }
    , [ activePath ] ) ;

    const isOpen = item => getCollapseOpen( groupId( item ) , item ) ;

    const trail = findActiveTrail( navigation , activePath ) ;

    const menu =
    {
        activePath ,
        folded ,
        groupId ,
        isOpen ,
        // The entry of the page, or the group that hides it.
        marked      : trail.find( item => item.type === COLLAPSE && !isOpen( item ) ) ?? trail.at( -1 ) ,
        onSelect    : handleSelect ,
        panel ,
        panelId ,
        pendingIndicator ,
        toggleGroup : item => setCollapse( groupId( item ) , !isOpen( item ) ) ,
        trail ,
    } ;

    const showList = navigationConfig?.show ;

    const list = showList &&
    (
        <nav aria-label={ label } className={ cn( styles.list , navigationConfig.className ) }>
            <ul>
                <RailItems items={ navigation } menu={ menu } />
            </ul>
        </nav>
    ) ;

    const scrollClass = cn( styles.scroll , 'touch-pan-y' ) ;

    const panelItem = panel.opened ? navigation?.find( item => item.type === COLLAPSE && groupId( item ) === panel.opened.id ) : null ;

    const foldLabel = folded ? expandLabel : collapseLabel ;

    const foldProps =
    {
        // The name says what it does : a state beside it would say it twice.
        'aria-label' : foldLabel ,
        as           : 'button' ,
        delay        : TIP_DELAY ,
        onClick      : fold ,
        position     : 'right' ,
        type         : 'button' ,
    } ;

    const versionText = showVersion !== false && versionConfig?.show !== false && notEmpty( version ) ? version : null ;

    const versionName = versionText && format( versionLabel , versionText ) ;

    return (
        <aside
            data-waiting = { state === null ? '' : undefined }
            className = { cn( 'h-full flex flex-col w-[min(20rem,85vw)] bg-base-200 text-base-content touch-pan-y' , className , styles.side , ACTIVE[ active ] ?? styles.notch ) }
            ref       = { sideRef }
        >
            <RailLogo label={ homeLabel } Logo={ Logo } onClick={ handleSelect } />

            { search && list
                ? (
                    <NavigationSearch
                        className       = { scrollClass }
                        fieldRef        = { fieldRef }
                        idle            = { folded }
                        leading         = {
                            <FloatingTip
                                aria-label = { searchLabel }
                                as         = "button"
                                className  = { styles.glass }
                                delay      = { TIP_DELAY }
                                onClick    = { openForSearch }
                                position   = "right"
                                ref        = { glassRef }
                                tip        = { folded ? searchLabel : undefined }
                                type       = "button"
                            >
                                <SearchIcon aria-hidden size="1.25rem" />
                            </FloatingTip>
                        }
                        listRef         = { listRef }
                        onAction        = { handleSelect }
                        onLeave         = { leaveSearch }
                        searchClassName = { styles.search }
                    >
                        { list }
                    </NavigationSearch>
                )
                : <div className={ scrollClass } ref={ listRef }>{ list }</div> }

            <div className={ styles.foot } data-empty={ ( place === 'edge' && !versionText ) || undefined } data-toggle={ place }>
                { place !== 'edge' && (
                    <FloatingTip { ...foldProps } className={ styles.fold } tip={ folded ? foldLabel : undefined }>
                        <CollapseIcon aria-hidden className={ styles.wide } size="1.5rem" />
                        <ExpandIcon aria-hidden className={ styles.compact } size="1.5rem" />
                        <span className={ styles.label }>{ collapseLabel }</span>
                    </FloatingTip>
                ) }
                { versionText && ( onVersion
                    ? <button aria-label={ versionName } className={ styles.version } onClick={ onVersion } type="button">{ versionText }</button>
                    : <span className={ styles.version }><span className="sr-only">{ versionName }</span><span aria-hidden>{ versionText }</span></span> ) }
            </div>

            { place === 'edge' && (
                <FloatingTip { ...foldProps } className={ cn( styles.edge , 'bg-base-100' ) } tip={ foldLabel }>
                    <EdgeIcon aria-hidden size="1.25rem" />
                </FloatingTip>
            ) }

            { panelItem && (
                <RailPanel
                    anchor     = { panel.opened.anchor }
                    enter      = { panel.opened.enter }
                    id         = { panelId }
                    item       = { panelItem }
                    key        = { panel.opened.id }
                    menu       = { menu }
                    panelProps = { panel.panelProps }
                />
            ) }
        </aside>
    ) ;
} ;

RailSidebar.displayName = 'RailSidebar' ;

export default RailSidebar ;
