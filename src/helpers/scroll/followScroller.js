import watchScroller from './watchScroller' ;

/**
 * As {@link module:helpers/scroll/watchScroller}, for what scrolls at one width and not
 * at another : it is looked for again when the window changes size.
 *
 * @module helpers/scroll/followScroller
 *
 * @param {() => Element} find - Gives what scrolls.
 * @param {( event? : Event ) => void} run - Also called when something else scrolls.
 * @param {{ deep? : boolean }} [options]
 * @returns {() => void} Stops it.
 *
 * @example
 * ```js
 * useEffect( () => followScroller( () => getScroller( scrollRef , 'drawer-content' ) , measure ) , [] ) ;
 * ```
 */
const followScroller = ( find , run , options ) =>
{
    let frame = find() ;
    let stop  = watchScroller( frame , run , options ) ;

    const look = () =>
    {
        const next = find() ;

        if ( next !== frame )
        {
            stop() ;

            frame = next ;
            stop  = watchScroller( frame , run , options ) ;

            run() ;
        }
    } ;

    window.addEventListener( 'resize' , look ) ;

    return () =>
    {
        window.removeEventListener( 'resize' , look ) ;
        stop() ;
    } ;
} ;

export default followScroller ;
