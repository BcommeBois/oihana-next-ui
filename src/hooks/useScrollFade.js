'use client' ;

import { useEffect , useLayoutEffect } from 'react' ;

import scrollFadeMask , { FADE , X , Y } from '../helpers/gestures/scrollFadeMask' ;

/**
 * Fades the element on the side where more of it is hidden.
 *
 * @param {?HTMLElement} node
 * @param {'x'|'y'} axis
 * @param {number} [tolerance]
 */
const paint = ( node , axis , tolerance ) =>
{
    if ( !node )
    {
        return ;
    }

    const { direction , overflowX , overflowY } = getComputedStyle( node ) ;

    const overflow = axis === Y ? overflowY : overflowX ;

    // A strip that becomes a column on a wide screen hides nothing any more.
    const mask = overflow === 'visible' ? '' : scrollFadeMask
    ( {
        axis ,
        clientHeight : node.clientHeight ,
        clientWidth  : node.clientWidth ,
        rtl          : direction === 'rtl' ,
        scrollHeight : node.scrollHeight ,
        scrollLeft   : node.scrollLeft ,
        scrollTop    : node.scrollTop ,
        scrollWidth  : node.scrollWidth ,
        tolerance ,
    } ) ;

    node.style.maskImage       = mask ;
    node.style.webkitMaskImage = mask ;

    // The keyboard brings an item clear of the fade.
    node.style[ axis === Y ? 'scrollPaddingBlock' : 'scrollPaddingInline' ] = mask ? `${ FADE }px` : '' ;
} ;

/**
 * A strip that scrolls sideways — or a list that scrolls up and down, with
 * `axis : 'y'` — fades where there is more to see, instead of cutting an item in two. The fade follows the scroll, the width and the content,
 * and goes away when everything fits.
 *
 * It writes on the element itself, with no render : give no `mask-image` of your
 * own to that element.
 *
 * @module hooks/useScrollFade
 *
 * @param {React.RefObject<HTMLElement>} ref - The element that scrolls.
 * @param {Object}  [options]
 * @param {'x'|'y'} [options.axis='x'] - The way it scrolls.
 * @param {boolean} [options.content=false] - Also follows the size of its first child, for a content that grows with no render : a group that opens little by little.
 * @param {number}  [options.tolerance=1] - What it may hide without a fade, in pixels : its own padding, for instance.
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
const useScrollFade = ( ref , { axis = X , content = false , tolerance } = {} ) =>
{
    // After every render : its content may have changed.
    useLayoutEffect( () => paint( ref.current , axis , tolerance ) ) ;

    useEffect( () =>
    {
        const node = ref.current ;

        if ( !node )
        {
            return undefined ;
        }

        const repaint = () => paint( node , axis , tolerance ) ;

        node.addEventListener( 'scroll' , repaint , { passive : true } ) ;

        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver( repaint ) ;

        observer?.observe( node ) ;

        if ( content && node.firstElementChild )
        {
            observer?.observe( node.firstElementChild ) ;
        }

        return () =>
        {
            node.removeEventListener( 'scroll' , repaint ) ;
            observer?.disconnect() ;
        } ;
    }
    , [ axis , content , ref , tolerance ] ) ;
} ;

export default useScrollFade ;
