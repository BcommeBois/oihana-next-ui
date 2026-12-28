'use client' ;

import { useEffect , useRef , useState } from 'react' ;

/** Milliseconds a pointer rests on an icon before its panel opens, and when another is already there. */
const OPEN_DELAY = 110 ;
const NEXT_DELAY = 60 ;

/** Milliseconds left to a pointer to go from the icon to the panel. */
const CLOSE_DELAY = 220 ;

const isTouch = event => event.pointerType === 'touch' ;

const isForward = event => event.key === ( getComputedStyle( event.currentTarget ).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight' ) ;

/**
 * The panel of a group, beside its icon : which one is open, and what opens and closes it.
 *
 * A mouse opens it by resting on the icon, a finger with a tap, the keyboard with Enter or the
 * arrow that points to it. It closes when the pointer leaves, on a click elsewhere, on `Escape`,
 * and when the page moves under it.
 *
 * @module display/ui/rail/useRailPanel
 *
 * @param {boolean} folded - The menu is in icons. Otherwise nothing opens.
 *
 * @returns {{ close : Function , opened : ?{ anchor : HTMLElement , enter : boolean , id : string } , panelProps : Object , triggerProps : Function }}
 *          `triggerProps( id )` goes on the icon, `panelProps` on the panel.
 */
const useRailPanel = folded =>
{
    const [ opened , setOpened ] = useState( null ) ;

    const finger   = useRef( false ) ;
    const panelRef = useRef( null ) ;
    const timer    = useRef( 0 ) ;

    if ( !folded && opened )
    {
        setOpened( null ) ;
    }

    const close = () =>
    {
        clearTimeout( timer.current ) ;
        setOpened( null ) ;
    } ;

    const open = ( id , anchor , enter ) =>
    {
        clearTimeout( timer.current ) ;
        setOpened( { anchor , enter , id } ) ;
    } ;

    const closeSoon = event =>
    {
        if ( !isTouch( event ) )
        {
            clearTimeout( timer.current ) ;
            timer.current = setTimeout( () => setOpened( null ) , CLOSE_DELAY ) ;
        }
    } ;

    const goBack = () =>
    {
        opened?.anchor.focus( { preventScroll : true } ) ;
        close() ;
    } ;

    useEffect( () => () => clearTimeout( timer.current ) , [] ) ;

    useEffect( () =>
    {
        if ( !opened )
        {
            return undefined ;
        }

        const { anchor } = opened ;

        const holds = target => panelRef.current?.contains( target ) ;

        const dismiss = () =>
        {
            clearTimeout( timer.current ) ;
            setOpened( null ) ;
        } ;

        const onPointerDown = ( { target } ) => { if ( !holds( target ) && !anchor.contains( target ) ) { dismiss() ; } } ;
        const onScroll      = ( { target } ) => { if ( !holds( target ) ) { dismiss() ; } } ;

        const onKeyDown = event =>
        {
            if ( event.key !== 'Escape' )
            {
                return ;
            }

            if ( holds( document.activeElement ) )
            {
                anchor.focus( { preventScroll : true } ) ;
            }

            dismiss() ;
        } ;

        document.addEventListener( 'pointerdown' , onPointerDown , true ) ;
        document.addEventListener( 'keydown' , onKeyDown ) ;
        window.addEventListener( 'resize' , dismiss ) ;
        window.addEventListener( 'scroll' , onScroll , true ) ;

        return () =>
        {
            document.removeEventListener( 'pointerdown' , onPointerDown , true ) ;
            document.removeEventListener( 'keydown' , onKeyDown ) ;
            window.removeEventListener( 'resize' , dismiss ) ;
            window.removeEventListener( 'scroll' , onScroll , true ) ;
        } ;
    }
    , [ opened ] ) ;

    const triggerProps = id =>
    ( {
        onClick : event =>
        {
            // A click made by a key has no detail : the focus goes into the panel.
            const byKey = event.detail === 0 ;

            if ( opened?.id === id && finger.current && !byKey )
            {
                close() ;
                return ;
            }

            open( id , event.currentTarget , byKey ) ;
        } ,
        onKeyDown : event =>
        {
            if ( isForward( event ) )
            {
                event.preventDefault() ;
                open( id , event.currentTarget , true ) ;
            }
        } ,
        onPointerDown  : event => { finger.current = isTouch( event ) ; } ,
        onPointerEnter : event =>
        {
            if ( isTouch( event ) )
            {
                return ;
            }

            const anchor = event.currentTarget ;

            clearTimeout( timer.current ) ;

            if ( opened?.id !== id )
            {
                timer.current = setTimeout( () => setOpened( { anchor , enter : false , id } ) , opened ? NEXT_DELAY : OPEN_DELAY ) ;
            }
        } ,
        onPointerLeave : closeSoon ,
    } ) ;

    const panelProps =
    {
        onBlur : ( { currentTarget , relatedTarget } ) =>
        {
            if ( relatedTarget && !currentTarget.contains( relatedTarget ) && relatedTarget !== opened?.anchor )
            {
                close() ;
            }
        } ,
        onKeyDown : event =>
        {
            const rows  = [ ...event.currentTarget.querySelectorAll( 'a, button' ) ] ;
            const index = rows.indexOf( document.activeElement ) ;
            const last  = rows.length - 1 ;

            const next = { ArrowDown : ( index + 1 ) % rows.length , ArrowUp : ( index + last ) % rows.length , End : last , Home : 0 }[ event.key ] ;

            if ( next !== undefined )
            {
                event.preventDefault() ;
                rows[ next ]?.focus() ;
                return ;
            }

            const back = getComputedStyle( event.currentTarget ).direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft' ;

            if ( event.key === back || ( event.key === 'Tab' && event.shiftKey && index === 0 ) )
            {
                event.preventDefault() ;
                goBack() ;
            }
            // The panel is at the end of the page : from the icon, the Tab goes on with the next one.
            else if ( event.key === 'Tab' && !event.shiftKey && index === last )
            {
                goBack() ;
            }
        } ,
        onPointerEnter : () => clearTimeout( timer.current ) ,
        onPointerLeave : closeSoon ,
        ref            : panelRef ,
    } ;

    return { close , opened : folded ? opened : null , panelProps , triggerProps } ;
} ;

export default useRailPanel ;
