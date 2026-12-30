'use client' ;

/**
 * Carousel — a row of cards wider than its frame, that scrolls sideways.
 *
 * The browser scrolls it : a finger, a trackpad, Shift and the wheel. It stops at
 * the edge of a card, and fades on the side where there are others. Two buttons,
 * next to the title and never over a card, go on by as many whole cards as are seen.
 * They are left out when every card fits, and hidden from a finger.
 *
 * It never moves by itself, and jumps for a reader who asked for less motion.
 *
 * ### Reading and keyboard
 *
 * It is a list, in a region that has the name of `title` or `label`. The Tab key goes
 * from one card that holds a link or a button to the next, and brings it into view ;
 * the two buttons reach the others, and after « Next » the Tab key goes on from the
 * first card that is shown.
 *
 * Leave 12 px above and under it : the row keeps that much for the shadow of its cards.
 *
 * For the images of one thing, one at a time, see `MediaGallery`.
 *
 * @module components/layouts/Carousel
 */

import { Children , Fragment , isValidElement , useCallback , useEffect , useId , useLayoutEffect , useRef , useState } from 'react' ;

import { MdChevronLeft , MdChevronRight } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import pagePlace         from '../../helpers/gestures/pagePlace' ;
import { FOCUSABLE }     from '../../helpers/keyboard/focusFirst' ;
import focusWithoutTrace from '../../helpers/scroll/focusWithoutTrace' ;

import useScrollFade from '../../hooks/useScrollFade' ;

import cn     from '../../themes/helpers/cn' ;
import getGap from '../../themes/spacing/gap' ;

import Button from '../Button' ;

/**
 * The most a card takes of the frame : the next one shows that it is there.
 * @type {string}
 */
const MOST = '85%' ;

/**
 * How far from its target a scroll has arrived, in pixels : browsers round.
 * @type {number}
 */
const TOLERANCE = 1 ;

/**
 * The padding of the row, in pixels : `px-1`, and the `scroll-ms-1` of the cards.
 * @type {number}
 */
const PADDING = 4 ;

/**
 * The cards of the row, with their keys. A fragment is opened : each of its children is a card.
 *
 * @param {React.ReactNode} children
 * @returns {Array<{ card : React.ReactNode , key : string }>}
 */
const cardsOf = children => Children.toArray( children ).flatMap( ( card , rank ) =>
{
    const key = `${ card.key ?? rank }` ;

    return isValidElement( card ) && card.type === Fragment
        ? cardsOf( card.props.children ).map( inner => ( { ...inner , key : `${ key }/${ inner.key }` } ) )
        : { card , key } ;
} ) ;

/**
 * What is scrolled, from the start of the row. A row read from right to left counts down from 0.
 *
 * @param {HTMLElement} node
 * @returns {number}
 */
const placeOf = node => Math.abs( node.scrollLeft ) ;

/**
 * @param {HTMLElement} node
 * @returns {number}
 */
const endOf = node => node.scrollWidth - node.clientWidth ;

/**
 * Where a card starts in the row, and its width.
 *
 * @param {HTMLElement} node - The row.
 * @param {boolean} rtl
 * @returns {Array<{ size : number , start : number }>}
 */
const measureCards = ( node , rtl ) =>
{
    const frame = node.getBoundingClientRect() ;

    return Array.from( node.children , card =>
    {
        const { left , right , width } = card.getBoundingClientRect() ;
        return { size : width , start : placeOf( node ) + ( rtl ? frame.right - right : left - frame.left ) } ;
    } ) ;
} ;

/** The row itself, once there is a card. */
const CarouselRow =
({
    action ,
    cards ,
    className ,
    gap ,
    itemWidth ,
    label ,
    path ,
    showButtons ,
    title ,
    titleAs : Title ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const id = useId() ;

    const row = useRef( null ) ;

    // The place the row is on its way to : a second press goes on from there.
    const target = useRef( null ) ;

    // The server does not know the width : it is most often too small for every card.
    const [ hidden , setHidden ] = useState( { after : true , before : false } ) ;

    // Its padding hides nothing.
    useScrollFade( row , { tolerance : PADDING } ) ;

    const look = useCallback( () =>
    {
        const node = row.current ;

        if ( !node )
        {
            return ;
        }

        const place  = placeOf( node ) ;
        const after  = endOf( node ) - place > PADDING ;
        const before = place > PADDING ;

        setHidden( last => ( last.after === after && last.before === before ? last : { after , before } ) ) ;
    }
    , [] ) ;

    // After every render : there may be other cards.
    useLayoutEffect( look ) ;

    useEffect( () =>
    {
        if ( typeof ResizeObserver === 'undefined' )
        {
            return undefined ;
        }

        const observer = new ResizeObserver( look ) ;

        observer.observe( row.current ) ;

        return () => observer.disconnect() ;
    }
    , [ look ] ) ;

    const free = () =>
    {
        target.current = null ;
    } ;

    const onScroll = () =>
    {
        look() ;

        if ( target.current !== null && Math.abs( placeOf( row.current ) - target.current ) <= TOLERANCE )
        {
            free() ;
        }
    } ;

    /** `choose` is given the row as it is, and says where it goes. */
    const go = choose =>
    {
        const node = row.current ;

        const { direction , scrollPaddingInlineStart } = getComputedStyle( node ) ;

        const rtl = direction === 'rtl' ;

        const place = choose
        ( {
            items : measureCards( node , rtl ) ,
            pad   : PADDING + ( Number.parseFloat( scrollPaddingInlineStart ) || 0 ) ,
            place : target.current ?? placeOf( node ) ,
            width : node.clientWidth ,
        } ) ;

        if ( place === null )
        {
            return ;
        }

        target.current = Math.max( 0 , Math.min( place , endOf( node ) ) ) ;

        node.scrollTo( { left : rtl ? -target.current : target.current } ) ;
    } ;

    const turn = back => go( seen => pagePlace( { ...seen , back } ) ) ;

    // The first card may be far behind. The focus is put on the one that is shown, and the key goes on from there.
    const onNextKeyDown = ( { ctrlKey , key , metaKey , shiftKey } ) =>
    {
        if ( key !== 'Tab' || shiftKey || ctrlKey || metaKey )
        {
            return ;
        }

        const node  = row.current ;
        const place = target.current ?? placeOf( node ) ;

        // Without a link in the cards, the browser stops at the row itself.
        if ( place > PADDING && node.querySelector( FOCUSABLE ) )
        {
            const items = measureCards( node , getComputedStyle( node ).direction === 'rtl' ) ;

            focusWithoutTrace( node.children[ items.findIndex( ( { start } ) => start >= place - TOLERANCE ) ] ) ;
        }
    } ;

    // The browser brings the link into view, and may leave its card cut. Not under a pointer : the card would move away from the press.
    const onFocus = ( { target : focused } ) =>
    {
        free() ;

        if ( !focused.matches( ':focus-visible' ) )
        {
            return ;
        }

        const whole = ( { items , pad , place , width } ) =>
        {
            const card = items[ Array.from( row.current.children ).findIndex( item => item.contains( focused ) ) ] ;

            return !card || ( card.start >= place - TOLERANCE && card.start + card.size <= place + width + TOLERANCE ) ? null : card.start - pad ;
        } ;

        // Once the browser has begun its own scroll : of two at once, the last one stays.
        requestAnimationFrame( () => row.current && go( whole ) ) ;
    } ;

    const button = ( back , there , Icon , name ) => (
        <Button
            aria-disabled = { !there || undefined }
            className     = "pointer-coarse:not-focus-visible:sr-only"
            icon          = { Icon }
            iconClassName = "rtl:rotate-180"
            onClick       = { there ? () => turn( back ) : undefined }
            onKeyDown     = { back ? undefined : onNextKeyDown }
            shape         = "circle"
            size          = "sm"
            style         = "ghost"
            title         = { name }
        />
    ) ;

    const buttons = showButtons && ( hidden.before || hidden.after ) ;

    const headed = !!( title || action ) ;

    return (
        <section
            aria-label      = { title ? undefined : label }
            aria-labelledby = { title ? id : undefined }
            { ...rest }
            className = { cn( 'relative w-full min-w-0' , className ) }
        >
            { ( headed || buttons ) && (
                <div className={ cn( 'flex min-h-8 items-center gap-2 mb-3' , !headed && 'pointer-coarse:not-focus-within:mb-0 pointer-coarse:not-focus-within:min-h-0' ) }>
                    { title && <Title className="min-w-0 text-lg font-semibold" id={ id }>{ title }</Title> }
                    <div className="ms-auto flex flex-none items-center gap-1">
                        { action }
                        { buttons && button( true  , hidden.before , MdChevronLeft  , labels.previous ?? 'Previous' ) }
                        { buttons && button( false , hidden.after  , MdChevronRight , labels.next     ?? 'Next' ) }
                    </div>
                </div>
            ) }

            {/* The padding holds the shadow and the focus ring of the cards, that the scroll would cut. `scroll-ms-1` below takes it back from where a card stops. */}
            <ul
                className     = { cn( 'relative -my-3 -ms-1 flex snap-x snap-mandatory list-none overflow-x-auto overscroll-x-contain px-1 py-3 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' , getGap( gap ) ) }
                onFocus       = { onFocus }
                onPointerDown = { free }
                onScroll      = { onScroll }
                onScrollEnd   = { free }
                onWheel       = { free }
                ref           = { row }
                // biome-ignore lint/a11y/noRedundantRoles: Safari forgets the list once its marks are off.
                role          = "list"
            >
                { cards.map( ( { card , key } ) => (
                    <li
                        className = "grid flex-none snap-start scroll-ms-1 grid-cols-[minmax(0,1fr)]"
                        key       = { key }
                        style     = { { width : `min( ${ typeof itemWidth === 'number' ? `${ itemWidth }px` : itemWidth } , ${ MOST } )` } }
                    >
                        { card }
                    </li>
                ) ) }
            </ul>
        </section>
    ) ;
} ;

CarouselRow.displayName = 'CarouselRow' ;

/**
 * @param {Object} props
 * @param {React.ReactNode} [props.action] - Next to the title : a link to all of them, for instance.
 * @param {React.ReactNode} [props.children] - The cards, of any kind. Nothing is drawn without one.
 * @param {string} [props.className]
 * @param {number|string|Object} [props.gap=4] - The space between two cards.
 * @param {number|string} [props.itemWidth='16rem'] - The width of a card, a number being pixels. Never more than 85 % of the frame : the start of the next one shows.
 * @param {string} [props.label] - The name read aloud, when no `title` is shown.
 * @param {string} [props.path='components.carousel'] - i18n path the labels are read from.
 * @param {boolean} [props.showButtons=true] - The two buttons. Without them, a mouse only has Shift and the wheel, and some browsers do not reach with the keyboard a card that holds no link.
 * @param {React.ReactNode} [props.title] - The title above the row. It names it too.
 * @param {React.ElementType} [props.titleAs='h2'] - Heading level of the title.
 * @returns {?React.JSX.Element}
 *
 * @example
 * ```jsx
 * <Carousel action={ <LinkButton href="/articles">See all</LinkButton> } title="Close to this one">
 *     { articles.map( article => <ArticleCard key={ article.id } { ...article } /> ) }
 * </Carousel>
 * ```
 *
 * @example
 * ```jsx
 * // Small cards, and no title of its own.
 * <Carousel gap={ 2 } itemWidth="10rem" label="This week">
 *     { days.map( day => <DayCard key={ day.id } { ...day } /> ) }
 * </Carousel>
 * ```
 */
const Carousel = ( { children , gap = 4 , itemWidth = '16rem' , path = 'components.carousel' , showButtons = true , titleAs = 'h2' , ...rest } ) =>
{
    const cards = cardsOf( children ) ;

    return cards.length > 0
        ? <CarouselRow { ...rest } cards={ cards } gap={ gap } itemWidth={ itemWidth } path={ path } showButtons={ showButtons } titleAs={ titleAs } />
        : null ;
} ;

Carousel.displayName = 'Carousel' ;

export default Carousel ;
