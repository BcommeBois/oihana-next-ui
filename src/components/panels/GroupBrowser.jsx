'use client' ;

/**
 * GroupBrowser — a list of groups on one side, the content of the chosen one
 * beside it. For what is too long for one list : settings, rights, a catalogue.
 *
 * It knows the groups only. What a group holds, how it is searched, filtered or
 * folded is the caller's, given as `children`.
 *
 * ### Two columns, or one after the other
 *
 * At and above `breakpoint`, both are seen : without a choice, the first group
 * shows. Below, the list comes first ; a group takes its place, with the way back
 * on top. `value` says which : `null` is « no choice yet ». Nothing is measured, it
 * is CSS, so the server draws the right one and nothing jumps.
 *
 * ### 🔑 A search crosses the groups
 *
 * With `searching`, no group is marked and `children` receives `null` : the content
 * shows at once, on a phone too. Choosing a group calls `onChange` as usual, even
 * for the one that was chosen before — clear the search there.
 *
 * ### ⚠️ The address, and the Back button of a phone
 *
 * `value` may come from {@link module:hooks/useShallowParam}, which REPLACES the
 * address : Back then leaves the page instead of returning to the list. An
 * application that wants the step writes it itself, with `history.pushState` or
 * `router.push`.
 *
 * @module components/panels/GroupBrowser
 *
 * @example
 * ```jsx
 * const [ group , setGroup ] = useState( null ) ;
 *
 * <GroupBrowser
 *     label    = "Settings"
 *     onChange = { setGroup }
 *     sections = {[
 *         { id : 'account' , label : 'Account' , groups : [
 *             { id : 'profile' , label : 'Profile' , icon : MdPerson   , count : 4 } ,
 *             { id : 'devices' , label : 'Devices' , icon : MdDevices  , count : 12 } ,
 *         ] } ,
 *     ]}
 *     value    = { group }
 * >
 *     { id => <Settings group={ id } /> }
 * </GroupBrowser>
 * ```
 *
 * @example In a dialog, each column scrolls by itself
 * ```jsx
 * <div className="h-[60dvh]">
 *     <GroupBrowser fill sections={ sections }>…</GroupBrowser>
 * </div>
 * ```
 */

import { useEffect , useId , useRef } from 'react' ;

import { MdArrowBack as BackIcon } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useScrollFade from '../../hooks/useScrollFade' ;
import useValue      from '../../hooks/useValue' ;

import cn from '../../themes/helpers/cn' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

import { LG , MD , SM , XL , XXL } from '../../themes/enums/breakpoints' ;

export const START = 'start' ;
export const END   = 'end' ;

/**
 * The classes of each breakpoint, whole literals : a class name put together at
 * runtime would never be emitted by Tailwind.
 */
const CLASSES =
{
    [ SM ] :
    {
        active  : 'sm:border-primary sm:bg-base-content/10' ,
        back    : 'sm:hidden' ,
        end     : 'sm:grid-cols-[minmax(0,1fr)_15rem]' ,
        endList : 'sm:order-last' ,
        hidden  : 'max-sm:hidden' ,
        row     : 'sm:min-h-9 sm:text-sm' ,
        start   : 'sm:grid-cols-[15rem_minmax(0,1fr)]' ,
        sticky  : 'sm:sticky sm:top-(--group-browser-top) sm:max-h-[calc(100dvh-var(--group-browser-top)-1rem)] sm:self-start sm:overflow-y-auto sm:pe-2' ,
    } ,
    [ MD ] :
    {
        active  : 'md:border-primary md:bg-base-content/10' ,
        back    : 'md:hidden' ,
        end     : 'md:grid-cols-[minmax(0,1fr)_15rem]' ,
        endList : 'md:order-last' ,
        hidden  : 'max-md:hidden' ,
        row     : 'md:min-h-9 md:text-sm' ,
        start   : 'md:grid-cols-[15rem_minmax(0,1fr)]' ,
        sticky  : 'md:sticky md:top-(--group-browser-top) md:max-h-[calc(100dvh-var(--group-browser-top)-1rem)] md:self-start md:overflow-y-auto md:pe-2' ,
    } ,
    [ LG ] :
    {
        active  : 'lg:border-primary lg:bg-base-content/10' ,
        back    : 'lg:hidden' ,
        end     : 'lg:grid-cols-[minmax(0,1fr)_15rem]' ,
        endList : 'lg:order-last' ,
        hidden  : 'max-lg:hidden' ,
        row     : 'lg:min-h-9 lg:text-sm' ,
        start   : 'lg:grid-cols-[15rem_minmax(0,1fr)]' ,
        sticky  : 'lg:sticky lg:top-(--group-browser-top) lg:max-h-[calc(100dvh-var(--group-browser-top)-1rem)] lg:self-start lg:overflow-y-auto lg:pe-2' ,
    } ,
    [ XL ] :
    {
        active  : 'xl:border-primary xl:bg-base-content/10' ,
        back    : 'xl:hidden' ,
        end     : 'xl:grid-cols-[minmax(0,1fr)_15rem]' ,
        endList : 'xl:order-last' ,
        hidden  : 'max-xl:hidden' ,
        row     : 'xl:min-h-9 xl:text-sm' ,
        start   : 'xl:grid-cols-[15rem_minmax(0,1fr)]' ,
        sticky  : 'xl:sticky xl:top-(--group-browser-top) xl:max-h-[calc(100dvh-var(--group-browser-top)-1rem)] xl:self-start xl:overflow-y-auto xl:pe-2' ,
    } ,
    [ XXL ] :
    {
        active  : '2xl:border-primary 2xl:bg-base-content/10' ,
        back    : '2xl:hidden' ,
        end     : '2xl:grid-cols-[minmax(0,1fr)_15rem]' ,
        endList : '2xl:order-last' ,
        hidden  : 'max-2xl:hidden' ,
        row     : '2xl:min-h-9 2xl:text-sm' ,
        start   : '2xl:grid-cols-[15rem_minmax(0,1fr)]' ,
        sticky  : '2xl:sticky 2xl:top-(--group-browser-top) 2xl:max-h-[calc(100dvh-var(--group-browser-top)-1rem)] 2xl:self-start 2xl:overflow-y-auto 2xl:pe-2' ,
    } ,
} ;

/** Where the focus goes once the choice is drawn. */
const TO_CONTENT = 'content' ;
const TO_LIST    = 'list' ;

/** Whether an element is on screen : the way back is hidden beside the list, the list is hidden on a phone. */
const isDrawn = node => !!node && node.getClientRects().length > 0 ;

/** Where what scrolls around an element starts on screen : the closest parent that has something to scroll, or the page. */
const getScrollTop = node =>
{
    for ( let parent = node.parentElement ; parent && parent !== document.body ; parent = parent.parentElement )
    {
        if ( parent.scrollHeight > parent.clientHeight && /auto|scroll/.test( getComputedStyle( parent ).overflowY ) )
        {
            return parent.getBoundingClientRect().top + parent.clientTop ;
        }
    }

    return 0 ;
} ;

/** Whether the top of an element is above the place its scroll margin keeps for it. */
const isAbove = node => node.getBoundingClientRect().top < getScrollTop( node ) + ( Number.parseFloat( getComputedStyle( node ).scrollMarginTop ) || 0 ) ;

/**
 * @typedef {Object} BrowsedGroup
 * @property {string}            id
 * @property {React.ReactNode}   label
 * @property {React.ElementType} [icon]  - A component, drawn before the label.
 * @property {number|string}     [count] - After the label : a number, or a text (`'3/12'`).
 * @property {boolean}           [muted] - Paler, and still a choice. By default, when `count` is `0`.
 */

/**
 * @typedef {Object} BrowsedSection
 * @property {string}          id
 * @property {React.ReactNode} [label] - The title over its groups. Without one, they follow the others.
 * @property {BrowsedGroup[]}  groups
 */

/**
 * @param {Object}           props
 * @param {'start'|'end'}    [props.align='start']      - The side of the list.
 * @param {React.ReactNode}  [props.backLabel]          - The way back to the list, on a phone. Defaults to the i18n `back` key read at `path`.
 * @param {'sm'|'md'|'lg'|'xl'|'2xl'} [props.breakpoint='md'] - At and above this width, the list and the content are side by side.
 * @param {React.ReactNode|((id: ?string, group: ?BrowsedGroup) => React.ReactNode)} props.children - The content, or a function called with the group shown ; with `null` during a search.
 * @param {string}           [props.className]
 * @param {?string}          [props.defaultValue=null]  - The first choice, when the component keeps it itself.
 * @param {boolean}          [props.fill=false]         - Takes the height of its parent, each column scrolling by itself : for a dialog. Without it, the page scrolls and the list stays in sight.
 * @param {string}           [props.label]              - The name of the list, for a screen reader. Defaults to the i18n `label` key read at `path`.
 * @param {(id: ?string) => void} [props.onChange]      - Called with the group chosen, or `null` for the way back.
 * @param {string}           [props.path='components.groupBrowser'] - i18n path the labels are read from ; in English otherwise.
 * @param {boolean}          [props.searching=false]    - A search crosses the groups : none is marked, and the content shows at once.
 * @param {BrowsedSection[]} props.sections
 * @param {string}           [props.stickyTop='1rem']   - How far from the top the list stays, under a bar of the page.
 * @param {?string}          [props.value]              - The group chosen. `null`, or one that is not there : no choice.
 */
const GroupBrowser =
({
    align        = START ,
    backLabel ,
    breakpoint   = MD ,
    children ,
    className ,
    defaultValue = null ,
    fill         = false ,
    label ,
    onChange ,
    path         = 'components.groupBrowser' ,
    searching    = false ,
    sections ,
    stickyTop    = '1rem' ,
    value : valueFromProps ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const listId = useId() ;

    const [ value , setValue ] = useValue( defaultValue , valueFromProps , onChange ) ;

    const backRef    = useRef( null ) ;
    const contentRef = useRef( null ) ;
    const listRef    = useRef( null ) ;
    const rootRef    = useRef( null ) ;

    // What the reader just asked for, and the group they came from.
    const asked = useRef( null ) ;
    const last  = useRef( null ) ;

    useScrollFade( listRef , { axis : 'y' } ) ;

    const groups = ( sections ?? [] ).flatMap( section => section.groups ?? [] ) ;
    const chosen = groups.find( ( { id } ) => id === value ) ?? null ;
    const shown  = searching ? null : chosen ?? groups[ 0 ] ?? null ;
    const inside = searching || chosen !== null ;

    const classes = CLASSES[ useScaledBreakpoint( CLASSES[ breakpoint ] ? breakpoint : MD ) ] ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: a choice is drawn when one of the two changes.
    useEffect( () =>
    {
        const target = asked.current ;

        asked.current = null ;

        if ( target === TO_LIST )
        {
            const buttons = listRef.current?.querySelectorAll( 'button[data-group]' ) ?? [] ;
            const button  = [ ...buttons ].find( ( { dataset } ) => dataset.group === last.current ) ?? buttons[ 0 ] ;

            if ( isDrawn( button ) )
            {
                button.focus() ;
            }

            return ;
        }

        if ( target !== TO_CONTENT )
        {
            return ;
        }

        contentRef.current?.scrollTo?.( { top : 0 } ) ;

        if ( isDrawn( backRef.current ) )
        {
            backRef.current.focus() ;
            return ;
        }

        // The page went down with the group before : back to the top of the new one. Not compared to
        // the list : a short group leaves it no room to stay in sight.
        const root = rootRef.current ;

        if ( root && !fill && isAbove( root ) )
        {
            root.scrollIntoView( { block : 'start' } ) ;
        }
    }
    , [ searching , value ] ) ;

    const choose = id =>
    {
        // The group already shown brings nothing new, unless a search was hiding it.
        if ( id === value && !searching )
        {
            return ;
        }

        asked.current = TO_CONTENT ;
        last.current  = id ;
        setValue( id ) ;
    } ;

    const goBack = () =>
    {
        asked.current = TO_LIST ;
        last.current  = value ;
        setValue( null ) ;
    } ;

    const content = typeof children === 'function' ? children( shown?.id ?? null , shown ) : children ;

    return (
        <div
            className = { cn
            (
                'grid grid-cols-1 gap-6' ,
                align === END ? classes.end : classes.start ,
                fill && 'h-full min-h-0 grid-rows-[minmax(0,1fr)]' ,
                className ,
            ) }
            ref       = { rootRef }
            style     = { { '--group-browser-top' : stickyTop , scrollMarginTop : stickyTop } }
        >
            <nav
                aria-label = { label ?? labels.label ?? 'Groups' }
                className  = { cn
                (
                    'flex min-w-0 flex-col gap-4' ,
                    align === END && classes.endList ,
                    fill ? 'min-h-0 overflow-y-auto pe-2' : classes.sticky , // The bar has its place, beside the counts.
                    inside && classes.hidden ,
                ) }
                ref        = { listRef }
            >
                { ( sections ?? [] ).map( ( { groups : items = [] , id , label : title } ) => (
                    <div key={ id }>
                        { title && <p className="px-3 pb-1 text-xs font-semibold text-muted" id={ `${ listId }-${ id }` }>{ title }</p> }
                        <ul aria-labelledby={ title ? `${ listId }-${ id }` : undefined } className="flex flex-col gap-0.5">
                            { items.map( ( { count , icon : Icon , id : group , label : name , muted = count === 0 } ) => (
                                <li key={ group }>
                                    <button
                                        aria-current = { shown?.id === group ? 'true' : undefined }
                                        className    = { cn
                                        (
                                            'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-e-field border-s-4 border-transparent px-3 py-1 text-start' ,
                                            'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current hover:bg-base-content/5' ,
                                            classes.row ,
                                            shown?.id === group && classes.active ,
                                        ) }
                                        data-group   = { group }
                                        onClick      = { () => choose( group ) }
                                        type         = "button"
                                    >
                                        { Icon && <Icon aria-hidden className={ cn( 'shrink-0 text-base-content/70' , muted && 'opacity-50' ) } size="1.125rem" /> }
                                        <span className={ cn( 'min-w-0 flex-1 wrap-break-word font-medium' , muted && 'text-muted' ) }>{ name }</span>
                                        { count !== undefined && count !== null && <span className="shrink-0 text-xs text-muted tabular-nums">{ count }</span> }
                                    </button>
                                </li>
                            ) ) }
                        </ul>
                    </div>
                ) ) }
            </nav>

            <div
                className = { cn( 'min-w-0' , fill && 'min-h-0 overflow-y-auto' , !inside && classes.hidden ) }
                ref       = { contentRef }
            >
                { !searching && (
                    <button
                        className = { cn( 'btn btn-ghost -ms-3 mb-3 gap-2' , classes.back ) }
                        onClick   = { goBack }
                        ref       = { backRef }
                        type      = "button"
                    >
                        <BackIcon aria-hidden className="size-5 rtl:rotate-180" />
                        { backLabel ?? labels.back ?? 'All the groups' }
                    </button>
                ) }
                { content }
            </div>
        </div>
    ) ;
} ;

GroupBrowser.displayName = 'GroupBrowser' ;

export default GroupBrowser ;
