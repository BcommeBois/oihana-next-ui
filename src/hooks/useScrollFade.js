'use client' ;

import { useEffect , useLayoutEffect } from 'react' ;

import scrollFadeMask , { FADE } from '../helpers/gestures/scrollFadeMask' ;

/**
 * Fades the strip on the side where more of it is hidden.
 *
 * @param {?HTMLElement} node
 */
const paint = node =>
{
    if ( !node )
    {
        return ;
    }

    const { direction , overflowX } = getComputedStyle( node ) ;

    // A strip that becomes a column on a wide screen hides nothing any more.
    const mask = overflowX === 'visible' ? '' : scrollFadeMask
    ( {
        clientWidth : node.clientWidth ,
        rtl         : direction === 'rtl' ,
        scrollLeft  : node.scrollLeft ,
        scrollWidth : node.scrollWidth ,
    } ) ;

    node.style.maskImage           = mask ;
    node.style.webkitMaskImage     = mask ;
    node.style.scrollPaddingInline = mask ? `${ FADE }px` : '' ; // The keyboard brings an item clear of the fade.
} ;

/**
 * A strip that scrolls sideways fades where there is more to see, instead of
 * cutting an item in two. The fade follows the scroll, the width and the content,
 * and goes away when everything fits.
 *
 * It writes on the element itself, with no render : give no `mask-image` of your
 * own to that element.
 *
 * @module hooks/useScrollFade
 *
 * @param {React.RefObject<HTMLElement>} ref - The element that scrolls.
 *
 * @example
 * ```jsx
 * const strip = useRef( null ) ;
 *
 * useScrollFade( strip ) ;
 *
 * return <div className="flex overflow-x-auto" ref={ strip }>…</div> ;
 * ```
 */
const useScrollFade = ( ref ) =>
{
    // After every render : its content may have changed.
    useLayoutEffect( () => paint( ref.current ) ) ;

    useEffect( () =>
    {
        const node = ref.current ;

        if ( !node )
        {
            return undefined ;
        }

        const repaint = () => paint( node ) ;

        node.addEventListener( 'scroll' , repaint , { passive : true } ) ;

        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver( repaint ) ;

        observer?.observe( node ) ;

        return () =>
        {
            node.removeEventListener( 'scroll' , repaint ) ;
            observer?.disconnect() ;
        } ;
    }
    , [ ref ] ) ;
} ;

export default useScrollFade ;
