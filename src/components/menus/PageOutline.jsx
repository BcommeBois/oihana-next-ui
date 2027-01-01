'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import { MdExpandMore } from 'react-icons/md' ;

import useI18n from '../../contexts/locale/useI18n' ;

import isModifiedClick   from '../../helpers/events/isModifiedClick' ;
import resolveRefElement from '../../helpers/react/resolveRefElement' ;
import readFragment      from '../../helpers/routes/readFragment' ;
import getScroller       from '../../helpers/scroll/getScroller' ;
import readHeadings      from '../../helpers/scroll/readHeadings' ;

import readVisit , { BEGINNINGS , BEGUN , NEW , RELOADED , RETURNED } from '../../helpers/routes/readVisit' ;

import { isAtLink , ROOM } from '../../helpers/scroll/sectionPlaces' ;

import { SCROLL_CONTAINER_CLASS } from '../../hooks/useResetScroll' ;

import useSections from '../../hooks/useSections' ;

import cn from '../../themes/helpers/cn' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

/** With one title, there is nothing to choose. */
const FEWEST = 2 ;

/** Where the folded outline gives way to the list. Whole class names : Tailwind reads them in the source. */
const COMPACT =
{
    sm : { fold : 'sm:hidden' , list : 'hidden sm:block' } ,
    md : { fold : 'md:hidden' , list : 'hidden md:block' } ,
    lg : { fold : 'lg:hidden' , list : 'hidden lg:block' } ,
    xl : { fold : 'xl:hidden' , list : 'hidden xl:block' } ,
    '2xl' : { fold : '2xl:hidden' , list : 'hidden 2xl:block' } ,
} ;

/** How far each level is set back. */
const PADDINGS = [ 'ps-3' , 'ps-6' , 'ps-9' , 'ps-12' , 'ps-15' ] ;

const LEVELS = [ 2 , 3 ] ;

/** Between two looks at a page that may still be scrolling, in milliseconds. */
const LOOK = 100 ;

/** A slow page may not move between two looks, though it is scrolling : it has stopped after as many. */
const STILL = 5 ;

const NO_LOCALE = {} ;

const NONE = [] ;

/**
 * Whether the reader stays where they are, away from the title of the address. `isEarly` : that title was there
 * from the start, and the browser could give them their place, even at the top.
 */
const keepsPlace = ( id , frame , isEarly ) =>
{
    const visit  = readVisit() ;
    const isPage = frame === document.scrollingElement ;

    if ( visit === BEGUN )
    {
        return true ;
    }

    // Followed in the application, a link may leave the page where the last one was. So does Back, in a frame.
    if ( visit === NEW || ( visit === RETURNED && !isPage ) || isAtLink( id , frame ) )
    {
        return false ;
    }

    return frame.scrollTop > 0 || ( isPage && isEarly && visit === RELOADED ) ;
} ;

/** The titles under the one they belong to, for a screen reader to say how many there are. */
const groupByTitle = ( items , highest ) =>
{
    const groups = [] ;

    for ( const item of items )
    {
        if ( ( item.level ?? highest ) > highest && groups.length > 0 )
        {
            groups.at( -1 ).parts.push( item ) ;
        }
        else
        {
            groups.push( { item , parts : [] } ) ;
        }
    }

    return groups ;
} ;

/**
 * @typedef {Object} OutlineItem
 * @property {string} id - The `id` of the title, or of its part.
 * @property {React.ReactNode} label - Its text.
 * @property {number} [level] - Its level, `2` for an `h2`. The highest one of the list by default.
 */

/**
 * The outline of a long page : its titles, the one being read, and a click to go to another.
 *
 * It reads the titles of the page by itself, or of `contentRef`, and follows a content
 * that changes. It then shows once the page is in the browser. Give `items` to have it
 * from the first render. The titles of a dialog are left out.
 *
 * A title without an `id` receives one. Write it yourself in a content that comes through
 * `Suspense` : React would say that the page has changed. Two `Markdown` with the same
 * title give it the same `id` : tell them apart with their `headingPrefix`.
 *
 * Each title is a true link : it can be copied, or opened in a tab. The address
 * follows a click, not the scroll, and the Back button leaves the page instead of going
 * up its titles. A page opened with the address of a title goes there.
 *
 * Below `compactBelow`, it is folded under a button. With less than two titles, it is
 * not there.
 *
 * It says nothing of its place : `className` holds it, `sticky` beside the text for one.
 * If it is higher than its place, give it `overflow-y-auto` : it keeps the current title
 * in sight.
 *
 * {@link module:hooks/useSections} does the same without a list.
 *
 * @module components/menus/PageOutline
 *
 * @param {Object} props
 * @param {string} [props.className] - Its place.
 * @param {'sm'|'md'|'lg'|'xl'|boolean} [props.compactBelow='lg'] - The width under which it is folded. `false` : never, `true` : always.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [props.contentRef] - Where the titles are read, without `items`. The `main` of the page by default.
 * @param {OutlineItem[]} [props.items] - The titles. By default, they are read in the page.
 * @param {string} [props.label] - Its name, and the text of the button. The one of `path` by default, « On this page ».
 * @param {number[]} [props.levels=[2,3]] - The levels of the titles that are read.
 * @param {number} [props.offset] - Height of the bar that covers the top of the page, in pixels. See {@link module:hooks/useSections}.
 * @param {string} [props.path='components.pageOutline'] - i18n path of the text.
 * @param {string} [props.scrollClassName='drawer-content'] - Class of what scrolls, without a `scrollRef` ; the page when there is none.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [props.scrollRef] - What scrolls.
 *
 * @returns {?React.ReactElement}
 *
 * @example
 * ```jsx
 * const text = useRef( null ) ;
 *
 * <div className="flex flex-col gap-6 lg:flex-row-reverse">
 *     <PageOutline
 *         className  = "lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:w-56 lg:self-start lg:overflow-y-auto"
 *         contentRef = { text }
 *     />
 *     <article ref={ text }>
 *         <Markdown>{ content }</Markdown>
 *     </article>
 * </div>
 * ```
 */
const PageOutline =
({
    className ,
    compactBelow = 'lg' ,
    contentRef ,
    items ,
    label ,
    levels = LEVELS ,
    offset ,
    path = 'components.pageOutline' ,
    scrollClassName = SCROLL_CONTAINER_CLASS ,
    scrollRef ,
    ...rest
}) =>
{
    const step = useScaledBreakpoint( compactBelow ) ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ found , setFound ] = useState( NONE ) ;

    const foldRef = useRef( null ) ;
    const rootRef = useRef( null ) ;

    const titles = items ?? found ;

    const { current , goTo } = useSections( titles.map( ( { id } ) => id ) , { gap : ROOM , offset , scrollClassName , scrollRef } ) ;

    const given = Boolean( items ) ;
    const read  = levels.join( ' ' ) ;

    useEffect( () =>
    {
        const content = given ? null : resolveRefElement( contentRef ) ?? document.querySelector( 'main' ) ;

        if ( !content )
        {
            return ;
        }

        const update = () =>
        {
            const next = readHeadings( content , read.split( ' ' ).map( Number ) ) ;

            setFound( before => JSON.stringify( before ) === JSON.stringify( next ) ? before : next ) ;
        } ;

        update() ;

        const changes = new MutationObserver( update ) ;

        changes.observe( content , { characterData : true , childList : true , subtree : true } ) ;

        return () => changes.disconnect() ;
    }
    , [ contentRef , given , read ] ) ;

    // The page opens on the title of its address, once : the browser has put it under the bar. The title may come
    // later than the page, in the language of the reader for one. It is too late once the reader has begun.
    const arrived = useRef( false ) ;

    /** Whether that title was there from the start. */
    const early = useRef( false ) ;

    useEffect( () =>
    {
        early.current = document.getElementById( readFragment() ) !== null ;

        const begin = () => { arrived.current = true ; } ;

        for ( const type of BEGINNINGS )
        {
            window.addEventListener( type , begin , { capture : true , once : true , passive : true } ) ;
        }

        return () =>
        {
            for ( const type of BEGINNINGS )
            {
                window.removeEventListener( type , begin , { capture : true } ) ;
            }
        } ;
    }
    , [] ) ;

    useEffect( () =>
    {
        if ( arrived.current || titles.length === 0 )
        {
            return ;
        }

        let still = 0 ;
        let timer ;

        const look = () =>
        {
            const id = readFragment() ;

            if ( arrived.current || !titles.some( title => title.id === id ) )
            {
                return ;
            }

            const frame = getScroller( scrollRef , scrollClassName ) ;

            if ( !keepsPlace( id , frame , early.current ) )
            {
                arrived.current = goTo( id , { focus : false , instant : true } ) ;
                return ;
            }

            // Not at the title yet, a page with `scroll-behavior : smooth` may be on its way to it.
            const { scrollTop } = frame ;

            timer = setTimeout( () =>
            {
                still = frame.scrollTop === scrollTop ? still + 1 : 0 ;

                if ( still === STILL )
                {
                    arrived.current = true ;
                    return ;
                }

                look() ;
            }
            , LOOK ) ;
        } ;

        // After the frame of the application, which starts a page at its top.
        const drawn = requestAnimationFrame( look ) ;

        return () =>
        {
            cancelAnimationFrame( drawn ) ;
            clearTimeout( timer ) ;
        } ;
    }
    , [ goTo , scrollClassName , scrollRef , titles ] ) ;

    // The current title stays in sight in an outline that scrolls. Never with `scrollIntoView` : it would move the page too.
    useEffect( () =>
    {
        const root = rootRef.current ;
        const link = current !== null && root?.scrollHeight > root?.clientHeight
            ? Array.from( root.querySelectorAll( '[aria-current]' ) ).find( element => element.getClientRects().length > 0 )
            : null ;

        if ( link )
        {
            const { bottom , height , top } = link.getBoundingClientRect() ;

            const place = root.getBoundingClientRect() ;

            if ( top < place.top + height )
            {
                root.scrollTop -= place.top + height - top ;
            }
            else if ( bottom > place.bottom - height )
            {
                root.scrollTop += bottom - place.bottom + height ;
            }
        }
    }
    , [ current ] ) ;

    if ( titles.length < FEWEST )
    {
        return null ;
    }

    const open = ( event , id ) =>
    {
        if ( isModifiedClick( event ) )
        {
            return ;
        }

        // Folded first : what is under it goes up.
        if ( foldRef.current )
        {
            foldRef.current.open = false ;
        }

        // A title that is hidden is left to the browser.
        if ( goTo( id ) )
        {
            event.preventDefault() ;
            window.history.replaceState( null , '' , `#${ encodeURIComponent( id ) }` ) ;
        }
    } ;

    const highest = Math.min( ...titles.map( ( { level = 6 } ) => level ) ) ;

    const draw = ( { id , label : text , level = highest } ) => (
        <a
            aria-current = { id === current ? 'location' : undefined }
            className    = { cn
            (
                '-ms-px block border-s-2 py-1 pe-2 text-sm text-muted transition-colors wrap-anywhere pointer-coarse:py-3' ,
                'hover:text-base-content focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary' ,
                PADDINGS[ Math.min( level - highest , PADDINGS.length - 1 ) ] ,
                id === current ? 'border-primary font-medium text-base-content' : 'border-transparent' ,
            ) }
            href         = { `#${ encodeURIComponent( id ) }` }
            onClick      = { event => open( event , id ) }
        >
            { text }
        </a>
    ) ;

    const list = (
        <ul className="border-s border-base-content/15">
            { groupByTitle( titles , highest ).map( ( { item , parts } ) => (
                <li key={ item.id }>
                    { draw( item ) }
                    { parts.length > 0 && (
                        <ul>
                            { parts.map( part => <li key={ part.id }>{ draw( part ) }</li> ) }
                        </ul>
                    ) }
                </li>
            ) ) }
        </ul>
    ) ;

    const name = label ?? labels.label ?? 'On this page' ;

    const compact = COMPACT[ step ] ;

    return (
        <nav { ...rest } aria-label={ name } className={ cn( 'print:hidden' , className ) } ref={ rootRef }>

            { ( compact || compactBelow === true ) && (
                <details className={ cn( 'group rounded-box bg-base-200' , compact?.fold ) } ref={ foldRef }>
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-box px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                        { name }
                        <MdExpandMore aria-hidden className="shrink-0 group-open:rotate-180 motion-safe:transition-transform" size="1.25rem" />
                    </summary>
                    <div className="px-4 pb-3">{ list }</div>
                </details>
            ) }

            { compactBelow !== true && (
                <div className={ compact?.list }>
                    <p aria-hidden className="mb-2 text-sm font-semibold">{ name }</p>
                    { list }
                </div>
            ) }

        </nav>
    ) ;
} ;

PageOutline.displayName = 'PageOutline' ;

export default PageOutline ;
