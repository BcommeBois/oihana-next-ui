/**
 * Calls back each time what is seen of a frame changes : it scrolls, or its height
 * or the one of its content does.
 *
 * With `deep`, it also hears of what comes and goes anywhere in the content : a group
 * that takes the place of another may have the same height.
 *
 * @module helpers/scroll/watchScroller
 *
 * @param {Element} frame - What scrolls.
 * @param {( event? : Event ) => void} run - Receives the event of a scroll, and something else for a height.
 * @param {{ deep? : boolean }} [options]
 * @returns {() => void} Stops it.
 *
 * @example
 * ```js
 * useEffect( () => watchScroller( frame.current , measure ) , [] ) ;
 * ```
 */
const watchScroller = ( frame , run , { deep = false } = {} ) =>
{
    // The page itself says that it scrolls on the document.
    const source = frame === document.scrollingElement ? document : frame ;

    source.addEventListener( 'scroll' , run , { passive : true } ) ;

    const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver( run ) ;

    // The height of a content is the one of its parts, which come and go. One that is watched again is measured again.
    const watch = () =>
    {
        sizes.disconnect() ;
        [ frame , ...frame.children ].forEach( element => { sizes.observe( element ) ; } ) ;
    } ;

    const parts = sizes && new MutationObserver( watch ) ;

    if ( sizes )
    {
        watch() ;
        parts.observe( frame , { childList : true , subtree : deep } ) ;
    }

    return () =>
    {
        source.removeEventListener( 'scroll' , run ) ;
        parts?.disconnect() ;
        sizes?.disconnect() ;
    } ;
} ;

export default watchScroller ;
