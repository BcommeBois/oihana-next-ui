'use client' ;

/**
 * ResponsiveLinkTabs — a `LinkTabs` that folds on a narrow screen : one button
 * names the open page, and opens the list of them all.
 *
 * Above `compactBelow` it is the `LinkTabs` it stands for, with the same props
 * and the same reading of the address. Both shapes are in the page and CSS shows
 * one of them, so nothing jumps while the page loads.
 *
 * The list comes from the bottom of the screen (`BottomSheet`), on two columns,
 * or from a side (`SidePanel`), on one. The pages that stand alone come first,
 * then each group under its title. In a group with an odd number of pages the
 * last one takes the whole line, so the others keep their place when the rights
 * of the reader change their number.
 *
 * The list stays up until the page has changed, then closes : with
 * `pendingIndicator`, the chosen row shows that it is waiting. It also closes
 * when the screen widens past `compactBelow`, since the tabs are back.
 *
 * With `paramName`, wrap it in a `Suspense`, as a `LinkTabs`.
 *
 * @module components/tabs/ResponsiveLinkTabs
 *
 * @example
 * ```jsx
 * <ResponsiveLinkTabs counts={ counts } labels={ labels } tabs={ tabs } />
 *
 * // A button up to 1024 px, whose list comes from the end edge from 768 px.
 * <ResponsiveLinkTabs
 *     compactBelow = "lg"
 *     placement    = { { xs : 'bottom' , md : 'end' } }
 *     tabs         = { tabs }
 * />
 * ```
 */

import { useCallback , useEffect , useRef , useState } from 'react' ;

import Link from 'next/link' ;
import { usePathname , useSearchParams } from 'next/navigation' ;

import { MdClose , MdUnfoldMore } from 'react-icons/md' ;

import LinkPending , { pendingOptions } from '../links/LinkPending' ;
import BottomSheet from '../modals/BottomSheet' ;
import SidePanel   from '../panels/SidePanel' ;

import NO_LOCALE       from '../../contexts/locale/noLocale' ;
import useI18n         from '../../contexts/locale/useI18n' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;

import isModifiedClick from '../../helpers/events/isModifiedClick' ;

import { markInPlace } from '../../helpers/routes/inPlaceNavigation' ;

import cn             from '../../themes/helpers/cn' ;
import useBreakpoint  from '../../themes/hooks/useBreakpoint' ;
import useBreakpoints from '../../themes/hooks/useBreakpoints' ;
import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import LinkTabs from './LinkTabs' ;

import dressTabs from './helpers/dressTabs' ;
import resolvePlacement , { BOTTOM } from './helpers/resolvePlacement' ;
import splitTabs from './helpers/splitTabs' ;

import { readTabsByParam , readTabsByPath } from './helpers/readTabs' ;

/**
 * What hides each shape, by `compactBelow`. Written in full for Tailwind.
 * @type {Object<string,{ bar : string , button : string }>}
 */
export const COMPACT_CLASSES =
{
    sm    : { bar : 'max-sm:hidden'  , button : 'sm:hidden'  } ,
    md    : { bar : 'max-md:hidden'  , button : 'md:hidden'  } ,
    lg    : { bar : 'max-lg:hidden'  , button : 'lg:hidden'  } ,
    xl    : { bar : 'max-xl:hidden'  , button : 'xl:hidden'  } ,
    '2xl' : { bar : 'max-2xl:hidden' , button : '2xl:hidden' } ,
} ;

/** The default i18n path. @type {string} */
const I18N_PATH = 'components.linkTabs' ;

/**
 * Whether a link leads to the query of the address already open.
 *
 * @param {HTMLAnchorElement} anchor
 * @returns {boolean}
 */
const keepsQuery = anchor => new URLSearchParams( anchor.search ).toString() === new URLSearchParams( window.location.search ).toString() ;

/**
 * Closes the list once the address has changed, by a row or by the browser's
 * own back button.
 *
 * @param {Object}   props
 * @param {Function} props.close
 * @param {string}   props.routeKey
 * @returns {null}
 */
const CloseOnArrival = ( { close , routeKey } ) =>
{
    const opened = useRef( routeKey ) ;

    useEffect( () =>
    {
        if ( opened.current !== routeKey )
        {
            opened.current = routeKey ;
            close() ;
        }
    } , [ close , routeKey ] ) ;

    return null ;
} ;

/**
 * The list on a side of the screen. It is drawn closed, then opened : a dialog
 * born open has nothing to slide from.
 *
 * @param {Object}          props
 * @param {React.ReactNode} props.children
 * @param {string}          props.closeTitle
 * @param {Function}        props.onClose
 * @param {boolean}         props.open
 * @param {'start'|'end'}   props.placement
 * @param {React.ReactNode} props.title
 */
const SideList = ( { children , closeTitle , onClose , open , placement , title } ) =>
{
    const ref = useRef( null ) ;

    useEffect( () =>
    {
        const node = ref.current ;

        if ( !node || node.open === open )
        {
            return ;
        }

        if ( open )
        {
            node.getBoundingClientRect() ;
            node.showModal() ;
        }
        else
        {
            node.close() ;
        }
    } , [ open ] ) ;

    return (
        <SidePanel
            closeTitle           = { closeTitle }
            contentClassName     = "px-0"
            fullScreenBreakpoint = { null }
            onClose              = { onClose }
            placement            = { placement }
            ref                  = { ref }
            showFooter           = { false }
            title                = { title }
            width                = "w-80 max-w-[85vw]"
        >
            { children }
        </SidePanel>
    ) ;
} ;

/**
 * The button and its list, once each tab knows whether it is active and where
 * it links.
 *
 * @param {Object} props - See `ResponsiveLinkTabs` and `helpers/readTabs`.
 */
const CompactTabs = ( { activeOf , byParam = false , className , compactBelow , hrefOf , path , pendingIndicator , placement , routeKey , scroll , tabs , title } ) =>
{
    const {
        change = 'Change section' ,
        close : closeLabel   = 'Close' ,
        title : defaultTitle = 'Sections' ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const { formatNumber } = useNumberFormat() ;

    const matches = useBreakpoints( { scaled : true } ) ;

    const [ open , setOpen ] = useState( false ) ;
    const [ side , setSide ] = useState( null ) ;

    const requestClose = useCallback( () => setOpen( false ) , [] ) ;

    // The tabs are back : nothing was asked for, so the list goes without a movement.
    const isWide = useBreakpoint( compactBelow ) ;

    useEffect( () =>
    {
        if ( isWide )
        {
            setOpen( false ) ;
            setSide( null ) ;
        }
    } , [ isWide ] ) ;

    const { groups , pages , singles } = splitTabs( tabs ) ;

    if ( pages.length === 0 )
    {
        return null ;
    }

    const heading = title ?? defaultTitle ;

    const current = pages.find( activeOf ) ;

    const drawCount = ( { count } , countClassName ) => typeof count === 'number' && (
        <span className={ cn( 'shrink-0 text-xs tabular-nums' , countClassName ) }>
            { formatNumber( count , { maximumFractionDigits : 0 } ) }
        </span>
    ) ;

    const drawIcon = Icon => Icon && <Icon aria-hidden="true" className="size-4.5 shrink-0" /> ;

    const drawPages = ( list , close ) => (
        <div className={ cn( 'grid gap-2' , side === BOTTOM && 'grid-cols-2' ) }>
            { list.map( tab =>
            {
                const active = activeOf( tab ) ;

                return (
                    <Link
                        aria-current = { active ? 'page' : undefined }
                        className    = { cn(
                            'flex min-h-12 min-w-0 items-center gap-2.5 rounded-field px-3 py-1.5 text-sm' ,
                            side === BOTTOM && 'last:odd:col-span-2' ,
                            active ? 'bg-primary font-semibold text-primary-content' : 'bg-base-200 text-base-content hover:bg-base-300' ,
                        ) }
                        href         = { hrefOf( tab ) }
                        key          = { tab.id }
                        onClick      = { event =>
                        {
                            if ( isModifiedClick( event ) )
                            {
                                return ;
                            }

                            const link = event.currentTarget ;

                            const same  = link.pathname === window.location.pathname ;
                            const exact = same && keepsQuery( link ) ;

                            // Asking for the open page again would hold the list until it comes back.
                            if ( exact )
                            {
                                event.preventDefault() ;
                            }

                            // `routeKey` will not change : nothing else would close the list.
                            if ( exact || ( same && !byParam ) )
                            {
                                close() ;
                            }
                            else if ( scroll === false )
                            {
                                markInPlace( link.href ) ;
                            }
                        } }
                        scroll       = { scroll }
                    >
                        { pendingIndicator
                            ? <LinkPending { ...pendingOptions( pendingIndicator ) }>{ drawIcon( tab.Icon ) }</LinkPending>
                            : drawIcon( tab.Icon ) }
                        <span className="line-clamp-2 min-w-0 flex-1 leading-tight">{ tab.label ?? tab.id }</span>
                        { drawCount( tab ) }
                    </Link>
                ) ;
            } ) }
        </div>
    ) ;

    const drawList = close => (
        <nav aria-label={ typeof heading === 'string' ? heading : defaultTitle } className="flex flex-col gap-3 px-1 pb-2">
            <CloseOnArrival close={ close } routeKey={ routeKey } />
            { singles.length > 0 && drawPages( singles , close ) }
            { groups.map( group => (
                <div className="flex flex-col gap-1.5" key={ group.id }>
                    <span className="px-1 text-xs font-semibold text-muted">{ group.label }</span>
                    { drawPages( group.pages , close ) }
                </div>
            ) ) }
        </nav>
    ) ;

    return (
        <>
            <button
                aria-expanded = { open }
                aria-haspopup = "dialog"
                className     = { cn(
                    'flex h-12 text-longer:h-auto text-longer:min-h-12 text-longer:py-1.5 w-full cursor-pointer items-center gap-2.5 rounded-field border border-base-300 bg-base-200 px-3 text-left text-base-content' ,
                    COMPACT_CLASSES[ compactBelow ].button ,
                    className ,
                ) }
                onClick       = { () =>
                {
                    setSide( resolvePlacement( placement , matches ) ) ;
                    setOpen( true ) ;
                } }
                type          = "button"
            >
                { drawIcon( current?.Icon ) }
                <span className={ cn( 'min-w-0 font-semibold' , TRUNCATE_NAME ) }>{ current ? current.label ?? current.id : heading }</span>
                { current && drawCount( current , 'text-muted' ) }
                <span className="sr-only">{ change }</span>
                <MdUnfoldMore aria-hidden="true" className="ms-auto size-5 shrink-0 text-base-content/70" />
            </button>

            { open && side === BOTTOM && (
                <BottomSheet ariaLabel={ typeof heading === 'string' ? heading : defaultTitle } onClose={ requestClose }>
                    { ( { close } ) => (
                        <>
                            <div className="flex items-center gap-3 px-1 pb-3">
                                <span className={ cn( 'min-w-0 flex-1 font-semibold' , TRUNCATE_NAME ) }>{ heading }</span>
                                <button
                                    aria-label = { closeLabel }
                                    className  = "btn btn-circle btn-ghost btn-sm shrink-0"
                                    onClick    = { close }
                                    type       = "button"
                                >
                                    <MdClose aria-hidden="true" size="1.25rem" />
                                </button>
                            </div>
                            { drawList( close ) }
                        </>
                    ) }
                </BottomSheet>
            ) }

            { side && side !== BOTTOM && (
                <SideList closeTitle={ closeLabel } key={ side } onClose={ requestClose } open={ open } placement={ side } title={ heading }>
                    { drawList( requestClose ) }
                </SideList>
            ) }
        </>
    ) ;
} ;

/**
 * By path : no search parameters read.
 *
 * @param {Object} props - See `ResponsiveLinkTabs`.
 */
const CompactPathTabs = ( { isActive , ...props } ) =>
{
    const pathname = usePathname() ;

    return <CompactTabs { ...props } { ...readTabsByPath( { isActive , pathname } ) } /> ;
} ;

/**
 * By query parameter : `useSearchParams` asks for a `Suspense` above it.
 *
 * @param {Object} props - See `ResponsiveLinkTabs`.
 */
const CompactQueryTabs = ( { isActive , paramName , resetParams , ...props } ) =>
{
    const pathname     = usePathname() ;
    const searchParams = useSearchParams() ;

    return <CompactTabs { ...props } { ...readTabsByParam( { isActive , paramName , pathname , resetParams , searchParams } ) } byParam /> ;
} ;

/**
 * Every prop of {@link module:components/tabs/LinkTabs} is taken, and reads the
 * same in both shapes ; a tab's `color` tints the underline of the bar only.
 *
 * @param {Object} props
 * @param {string} [props.buttonClassName] - Additional class names for the button ; `className` goes to the bar.
 * @param {'sm'|'md'|'lg'|'xl'|'2xl'|false} [props.compactBelow='sm'] - Breakpoint below which the tabs fold into a button. `false` never folds them.
 * @param {string} [props.path='components.linkTabs'] - The i18n path of the words : `title`, `change`, `close`.
 * @param {'bottom'|'start'|'end'|Object} [props.placement='bottom'] - Where the list comes from, or one side by width : `{ xs : 'bottom' , md : 'end' }`. Read when the list opens.
 * @param {React.ReactNode} [props.title] - The title of the list, also shown by the button when no tab is active. Defaults to the i18n `title`.
 * @returns {?React.ReactElement}
 */
const ResponsiveLinkTabs =
({
    buttonClassName ,
    compactBelow : compactAtDefault = 'sm' ,
    path = I18N_PATH ,
    placement = BOTTOM ,
    title ,
    ...props
}) =>
{
    const compactBelow = useScaledBreakpoint( compactAtDefault ) ;

    const classes = COMPACT_CLASSES[ compactBelow ] ;

    if ( !classes )
    {
        return <LinkTabs { ...props } /> ;
    }

    const { allow , className , counts , hideSingle = false , isActive , labels , paramName , pendingIndicator = false , resetParams , tabs } = props ;

    const shown = dressTabs( tabs , { allow , counts , labels } ) ;

    if ( hideSingle && shown.length <= 1 )
    {
        return null ;
    }

    const compact = { className : buttonClassName , compactBelow , isActive , path , pendingIndicator , placement , tabs : shown , title } ;

    return (
        <>
            <LinkTabs { ...props } className={ cn( className , classes.bar ) } />
            { paramName
                ? <CompactQueryTabs { ...compact } paramName={ paramName } resetParams={ resetParams } />
                : <CompactPathTabs { ...compact } /> }
        </>
    ) ;
} ;

ResponsiveLinkTabs.displayName = 'ResponsiveLinkTabs' ;

export default ResponsiveLinkTabs ;
