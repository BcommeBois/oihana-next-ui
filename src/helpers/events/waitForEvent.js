/**
 * The next event of a kind, as a promise.
 *
 * @module helpers/events/waitForEvent
 *
 * @param {EventTarget} target
 * @param {string} type
 * @param {Object} [options]
 * @param {string} [options.failure='error'] - The event that rejects.
 * @param {AbortSignal} [options.signal] - Rejects with its reason.
 * @param {number} [options.timeout] - In milliseconds ; without it, there is no end to the wait.
 * @returns {Promise<Event>}
 *
 * @example
 * ```js
 * const seeked = waitForEvent( video , 'seeked' , { timeout : 5000 } ) ;
 *
 * video.currentTime = 12 ;
 *
 * await seeked ;
 * ```
 */
const waitForEvent = ( target , type , { failure = 'error' , signal , timeout } = {} ) => new Promise( ( resolve , reject ) =>
{
    if ( signal?.aborted )
    {
        reject( signal.reason ) ;
        return ;
    }

    const own = new AbortController() ;

    let timer ;

    const settle = end => value =>
    {
        clearTimeout( timer ) ;
        own.abort() ;
        end( value ) ;
    } ;

    const fail = settle( reject ) ;

    const options = { signal : own.signal } ;

    target.addEventListener( type , settle( resolve ) , options ) ;
    target.addEventListener( failure , () => fail( target.error ?? new Error( `« ${ failure } » came before « ${ type } ».` ) ) , options ) ;
    signal?.addEventListener( 'abort' , () => fail( signal.reason ) , options ) ;

    if ( timeout !== undefined )
    {
        timer = setTimeout( () => fail( new DOMException( `No « ${ type } » after ${ Math.round( timeout ) } ms.` , 'TimeoutError' ) ) , Math.max( 0 , timeout ) ) ;
    }
} ) ;

export default waitForEvent ;
