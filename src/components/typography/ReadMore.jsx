'use client' ;

import { useId , useLayoutEffect , useRef , useState } from 'react' ;

import { MdExpandLess , MdExpandMore } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import { scrolls } from '../../helpers/scroll/getScroller' ;
import { barOf }   from '../../helpers/scroll/sectionPlaces' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

import './styles/read-more.css' ;

/** The height of the lines that are left. Printed, or without a script to unfold it, the text is whole. */
const CUT = 'max-h-[calc(var(--read-more-lines)*1lh)] overflow-hidden noscript:max-h-none print:max-h-none' ;

/**
 * Before it is measured, on a page that comes drawn from the server : the button has its room if the text
 * reaches it, and a short text nothing more than its own. The lines that will be cut are not seen.
 */
const GUESS = 'max-h-[calc(var(--read-more-lines)*1lh+var(--size-field,0.25rem)*8+0.25rem)] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_calc(var(--read-more-lines)*1lh),transparent_0)] noscript:max-h-none noscript:[mask-image:none] print:max-h-none print:[mask-image:none]' ;

/** The last line fades, for the reader to know that the text goes on. */
const FADE = '[mask-image:linear-gradient(to_bottom,#000_calc(100%-1lh),#0006_calc(100%-0.25lh),transparent)] noscript:[mask-image:none] print:[mask-image:none]' ;

/** Milliseconds after which the place of the button is not held any more : the application has refused to fold the text. */
const PATIENCE = 500 ;

/**
 * What scrolls around an element : a dialog, the frame of the application, or the page. A box may be
 * allowed to, with nothing to scroll. In a dialog that does not, it is not the page behind.
 */
const frameOf = element =>
{
    for ( let around = element.parentElement ; around && around !== document.body ; around = around.parentElement )
    {
        if ( scrolls( around ) && around.scrollHeight > around.clientHeight )
        {
            return around ;
        }

        if ( getComputedStyle( around ).position === 'fixed' )
        {
            return null ;
        }
    }

    return document.scrollingElement ;
} ;

const topOf = element => element.getBoundingClientRect().top ;

/**
 * Cuts a long text after a few lines, with a button under it to read it whole, then to
 * fold it again. A text that is short enough has no button.
 *
 * It takes a plain text or any content : several paragraphs, a `Markdown`. A screen
 * reader and a search engine have the whole of it, and so has a printed page.
 *
 * The keyboard on a link that is cut, or the search of the browser that finds a word
 * there, unfolds it. Folding it leaves the button under the hand of the reader.
 *
 * @module components/typography/ReadMore
 *
 * @param {Object} props - Whatever else is given goes to the element around.
 * @param {React.ReactNode} props.children - The text.
 * @param {string} [props.buttonClassName] - Additional classes of the button.
 * @param {string} [props.className] - Additional classes of the element around.
 * @param {string} [props.contentClassName] - Additional classes of the text : its size, its color.
 * @param {boolean} [props.defaultOpen=false] - Whole at first.
 * @param {string} [props.lessLabel] - The text of the button once the text is whole. The one of `path` by default, « Show less ».
 * @param {number} [props.lines=4] - How many lines are left, in the size of the text.
 * @param {string} [props.moreLabel] - The text of the button. The one of `path` by default, « Read more ».
 * @param {( open : boolean ) => void} [props.onOpenChange] - Called when the reader unfolds or folds it.
 * @param {boolean} [props.open] - Whole or not, when the application holds it.
 * @param {string} [props.path='components.readMore'] - i18n path of the texts.
 * @param {string} [props.subject] - What the text is about, read aloud after the button : in a list, all of them say the same.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <ReadMore lines={ 3 } subject={ book.title }>{ book.summary }</ReadMore>
 *
 * <ReadMore lines={ 8 }>
 *     <Markdown>{ content }</Markdown>
 * </ReadMore>
 * ```
 */
const ReadMore =
({
    buttonClassName ,
    children ,
    className ,
    contentClassName ,
    defaultOpen = false ,
    lessLabel ,
    lines = 4 ,
    moreLabel ,
    onOpenChange ,
    open : openProp ,
    path = 'components.readMore' ,
    subject ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ focused   , setFocused   ] = useState( false ) ;
    const [ openState , setOpenState ] = useState( defaultOpen ) ;

    /** `null` until it is measured. */
    const [ isLong , setIsLong ] = useState( null ) ;

    const boxRef    = useRef( null ) ;
    const buttonRef = useRef( null ) ;
    const limitRef  = useRef( null ) ;
    const textRef   = useRef( null ) ;

    /** What the page has to keep in place, once drawn. */
    const held = useRef( null ) ;

    const id = useId() ;

    const open = openProp ?? openState ;

    const wasOpen = useRef( open ) ;

    useLayoutEffect( () =>
    {
        const box = boxRef.current ;

        let known = null ;

        const measure = () =>
        {
            const { height } = textRef.current.getBoundingClientRect() ;

            // Not drawn, in a closed tab for one, it says nothing.
            if ( height === 0 )
            {
                return ;
            }

            const long = height > limitRef.current.getBoundingClientRect().height ;

            // What the reader has just opened in a short text is not cut under their hand.
            if ( long && known === false && box.contains( document.activeElement ) )
            {
                setOpenState( true ) ;
            }

            known = long ;
            setIsLong( long ) ;
        } ;

        measure() ;

        // A link to a part that is cut has scrolled it before the page was ready.
        if ( box.scrollTop > 0 )
        {
            box.dispatchEvent( new Event( 'scroll' ) ) ;
        }

        const sizes = new ResizeObserver( measure ) ;

        sizes.observe( limitRef.current ) ;
        sizes.observe( textRef.current ) ;

        return () => sizes.disconnect() ;
    }
    , [] ) ;

    useLayoutEffect( () =>
    {
        const { at , by , frame : heldFrame , open : asked , top } = held.current ?? {} ;

        held.current = null ;

        // A browser gives back to the box the place it was scrolled to before.
        if ( wasOpen.current && !open )
        {
            boxRef.current.scrollTop = 0 ;
        }

        wasOpen.current = open ;

        if ( asked !== open || performance.now() - at > PATIENCE )
        {
            return ;
        }

        // Folded, a dialog may have nothing to scroll any more. Unfolded, it may have just begun to.
        const frame = open ? frameOf( boxRef.current ) : heldFrame ;

        // Unfolded by what was found in it, or folded from under its first lines.
        const moved = open ? by : topOf( buttonRef.current ) - top ;

        if ( moved && frame )
        {
            frame.scrollTo( { behavior : 'instant' , top : frame.scrollTop + moved } ) ;
        }
    }
    , [ open ] ) ;

    const change = next =>
    {
        setOpenState( next ) ;
        onOpenChange?.( next ) ;
    } ;

    const handleClick = () =>
    {
        const frame = open ? frameOf( boxRef.current ) : null ;

        const start = frame && ( frame === document.scrollingElement ? 0 : topOf( frame ) ) + barOf( frame ) ;

        // With its first lines in sight, there is nothing to hold.
        held.current = frame && topOf( boxRef.current ) < start
            ? { at : performance.now() , frame , open : false , top : topOf( buttonRef.current ) }
            : null ;

        change( !open ) ;
    } ;

    // The browser scrolls what is cut to show a link that takes the focus, or a word it has found.
    const handleScroll = ( { currentTarget , target } ) =>
    {
        if ( !open && target === currentTarget && target.scrollTop > 0 )
        {
            held.current = { at : performance.now() , by : target.scrollTop , open : true } ;
            change( true ) ;
        }
    } ;

    // A text that is whole without a button is not cut, be it for its margins only.
    const isCut = !open && isLong !== false ;

    // Whole, it keeps the room of a button until it is measured. The style sheet takes it away from a short text.
    const hasButton = focused || ( isLong ?? open ) ;

    const text = open ? lessLabel ?? labels.less ?? 'Show less' : moreLabel ?? labels.more ?? 'Read more' ;

    return (
        <div { ...rest } className={ cn( 'oihana-read-more flex flex-col items-start gap-1' , className ) }>
            <div
                className = { cn( 'relative w-full' , isCut && ( isLong ? [ CUT , FADE ] : GUESS ) , contentClassName ) }
                id        = { id }
                onScroll  = { handleScroll }
                ref       = { boxRef }
                style     = { { '--read-more-lines' : lines } }
            >
                { /* Half a line over what is left : a button that shows no more than that is of no use. */ }
                <span aria-hidden className="oihana-read-more-probe invisible absolute inset-y-0 start-0 w-px overflow-hidden">
                    <span className="block h-[calc((var(--read-more-lines)+0.5)*1lh)]" ref={ limitRef } />
                </span>
                <div ref={ textRef }>{ children }</div>
            </div>
            { hasButton && (
                <Button
                    aria-controls = { id }
                    aria-label    = { subject ? format( labels.named ?? '{0}: {1}' , text , subject ) : undefined }
                    className     = { cn( '-ms-3 print:hidden noscript:hidden' , isLong === null && 'oihana-read-more-guess invisible' , buttonClassName ) }
                    icon          = { open ? MdExpandLess : MdExpandMore }
                    onBlur        = { () => setFocused( false ) }
                    onClick       = { handleClick }
                    onFocus       = { () => setFocused( true ) }
                    ref           = { buttonRef }
                    size          = "sm"
                    style         = "ghost"
                >
                    { text }
                </Button>
            ) }
        </div>
    ) ;
} ;

ReadMore.displayName = 'ReadMore' ;

export default ReadMore ;
