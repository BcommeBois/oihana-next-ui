'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

/**
 * Telling a deliberate hover from a pointer merely passing through.
 *
 * A tooltip that opens the instant a pointer touches its trigger turns a row of
 * eight blocks into eight bubbles flashing in sequence. The delay is what makes
 * the difference between « the reader stopped here » and « the pointer went
 * past » — and it belongs on the way **in** only : once a bubble is up, the
 * reader has asked for it, and taking it away must feel immediate.
 *
 * ### Three ways to open, and one that must not
 *
 * A **mouse** hovers, and waits out the delay. A **keyboard** focuses, and opens
 * at once — a reader who tabbed to a control has already committed, and a delay
 * there is only a stutter. A **finger** does neither : there is no hovering on a
 * touch screen, and a tap has somewhere better to go — the panel, the link, the
 * button underneath. Opening on touch would put a bubble between the reader and
 * what they meant to press.
 *
 * 🚨 **And a focus nobody asked for must not open anything.** `focus` is
 * not only what a `Tab` produces : a native `<dialog>` opened with `showModal()`
 * hands the focus to its first focusable descendant all by itself, so a tooltip
 * on that element used to appear the instant the dialog did, with no reader
 * anywhere near it. The same goes for every other programmatic focus. Only a
 * focus that FOLLOWS A KEY PRESS opens the bubble, which is what « a reader who
 * tabbed to a control » meant all along — and it is read from what the reader
 * last did rather than from `:focus-visible`, whose match on a programmatic
 * focus is a browser heuristic and not a rule.
 *
 * The keys that act — Enter, Space, Escape — are not a move : they open and
 * close a dialog, and the focus that follows is the dialog's doing. Closed with
 * Escape, it hands the focus back to its button, whose bubble used to stay.
 *
 * ### In more contrast, the bubble can be reached
 *
 * A reader who enlarges the screen moves the pointer onto the bubble to read it. Under
 * `data-display-contrast="more"`, the bubble waits a moment for the pointer, and stays while it is
 * there. Elsewhere it goes at once : one that can be reached hides what it covers from a click.
 *
 * @module hooks/useHoverIntent
 *
 * @param {Object} [props]
 * @param {number} [props.delay=400] - Milliseconds a pointer must dwell before opening.
 * @param {boolean} [props.disabled=false] - Never open.
 * @param {Function} [props.onOpenChange] - Called with the new state.
 *
 * @returns {{ anchorRef: Object, bubbleProps: Object, close: Function, isOpen: boolean, isReachable: boolean, triggerProps: Object }}
 *          Spread `triggerProps` onto the element being described, and `bubbleProps` onto the bubble.
 *
 * @example
 * ```jsx
 * const { anchorRef , isOpen , triggerProps } = useHoverIntent() ;
 *
 * <button ref={ anchorRef } { ...triggerProps }>Hover me</button>
 * { isOpen && <Bubble anchor={ anchorRef.current } /> }
 * ```
 */
/**
 * The keys that act on what has the focus, and do not move it themselves.
 * @type {string[]}
 */
const ACTING_KEYS = [ 'Enter' , 'Escape' , ' ' ] ;

/** How long a bubble that can be reached waits for the pointer, in milliseconds. As in `themes/base.css`. */
const GRACE = 300 ;

/**
 * Whether the last thing the reader did was move with the keyboard.
 *
 * Module-level on purpose : it describes the reader, not a trigger, and every
 * trigger on the page asks the same question. One pair of listeners answers it
 * for all of them.
 *
 * @type {boolean}
 */
let keyboardLast = false ;

/**
 * Whether the pair above is already attached.
 * @type {boolean}
 */
let watching = false ;

/**
 * Starts watching what the reader uses, once per document.
 *
 * Both listeners are passive and on the capture phase, so nothing downstream
 * can stop them being told — a handler calling `stopPropagation` on a keydown
 * would otherwise leave the flag stale.
 */
const watchModality = () =>
{
    if ( watching || typeof document === 'undefined' )
    {
        return ;
    }

    watching = true ;

    document.addEventListener( 'keydown'     , event => { keyboardLast = !ACTING_KEYS.includes( event.key ) ; } , { capture : true , passive : true } ) ;
    document.addEventListener( 'pointerdown' , () => { keyboardLast = false ; } , { capture : true , passive : true } ) ;
} ;

const useHoverIntent = ( props = {} ) =>
{
    const { delay = 400 , disabled = false , onOpenChange } = props ;

    const [ isOpen      , setIsOpen      ] = useState( false ) ;
    const [ isReachable , setIsReachable ] = useState( false ) ;

    const anchorRef = useRef( null ) ;
    const timer     = useRef( 0 ) ;

    const change = useCallback( ( next ) =>
    {
        if ( next )
        {
            setIsReachable( Boolean( anchorRef.current?.closest?.( '[data-display-contrast="more"]' ) ) ) ;
        }

        setIsOpen( current =>
        {
            if ( current !== next )
            {
                onOpenChange?.( next ) ;
            }

            return next ;
        } ) ;
    }
    , [ onOpenChange ] ) ;

    const close = useCallback( () =>
    {
        clearTimeout( timer.current ) ;
        change( false ) ;
    }
    , [ change ] ) ;

    const open = useCallback( ( now ) =>
    {
        if ( disabled )
        {
            return ;
        }

        clearTimeout( timer.current ) ;

        if ( now )
        {
            change( true ) ;
            return ;
        }

        timer.current = setTimeout( () => change( true ) , delay ) ;
    }
    , [ change , delay , disabled ] ) ;

    // A bubble anchored to something that has since scrolled away points at
    // nothing. Closing is the honest answer ; following would ask every scroll
    // frame to recompute a position nobody is reading.
    useEffect( () =>
    {
        if ( !isOpen )
        {
            return ;
        }

        const dismiss = () => close() ;

        const key = ( pressed ) =>
        {
            if ( pressed.key === 'Escape' )
            {
                close() ;
            }
        } ;

        window.addEventListener( 'scroll' , dismiss , true ) ;
        window.addEventListener( 'resize' , dismiss ) ;
        window.addEventListener( 'keydown' , key ) ;

        return () =>
        {
            window.removeEventListener( 'scroll' , dismiss , true ) ;
            window.removeEventListener( 'resize' , dismiss ) ;
            window.removeEventListener( 'keydown' , key ) ;
        } ;
    }
    , [ close , isOpen ] ) ;

    useEffect( () => () => clearTimeout( timer.current ) , [] ) ;

    // In an effect rather than during the render : a module-level side effect
    // would run on the server, where there is no document to listen to.
    useEffect( watchModality , [] ) ;

    const leave = useCallback( () =>
    {
        if ( !isOpen || !isReachable )
        {
            close() ;
            return ;
        }

        clearTimeout( timer.current ) ;

        timer.current = setTimeout( close , GRACE ) ;
    }
    , [ close , isOpen , isReachable ] ) ;

    const bubbleProps = isReachable
        ? { onPointerEnter : () => clearTimeout( timer.current ) , onPointerLeave : leave }
        : {} ;

    const triggerProps =
    {
        // A finger produces `pointerenter` too, immediately before its tap. The
        // pointer type is the only thing that tells them apart.
        onPointerEnter : ( look ) => { if ( look.pointerType !== 'touch' ) { open( false ) ; } } ,
        onPointerLeave : leave ,
        onPointerDown  : close ,
        onFocus        : () => { if ( keyboardLast ) { open( true ) ; } } ,
        onBlur         : close ,
    } ;

    return { anchorRef , bubbleProps , close , isOpen , isReachable , triggerProps } ;
} ;

export default useHoverIntent ;
