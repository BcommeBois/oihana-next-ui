import { ARRIVED , FAILED , QUICK , READY , WAITING } from './watchImage' ;

/**
 * @typedef {Object} AddressEntry
 * @property {Set<Function>} listeners
 * @property {string}        status
 */

/**
 * What is known of each address, for the life of the page.
 * @type {Map<string,AddressEntry>}
 */
const addresses = new Map() ;

/**
 * Reads an address, once for everyone who waits for it.
 *
 * @param {string} src
 * @returns {AddressEntry}
 */
const read = src =>
{
    const entry = { listeners : new Set() , status : WAITING } ;
    const image = new Image() ;
    const start = performance.now() ;

    const end = status =>
    {
        // Whoever asks later finds it there : only those who waited hear « arrived ».
        entry.status = status === ARRIVED ? READY : status ;

        for ( const listener of [ ...entry.listeners ] )
        {
            listener( status ) ;
        }
    } ;

    image.onerror = () => end( FAILED ) ;
    image.onload  = () => end( performance.now() - start < QUICK ? READY : ARRIVED ) ;

    // The way a browser asks for a mask : one request serves both.
    image.crossOrigin = 'anonymous' ;
    image.src         = src ;

    if ( image.complete && image.naturalWidth > 0 )
    {
        image.onload = null ;
        entry.status = READY ;
    }

    return entry ;
} ;

/**
 * Follows the loading of an image given by its address, for what has no `<img>`
 * to listen to : a CSS mask, a background.
 *
 * An address that failed is read again once nobody shows it any more.
 *
 * @module helpers/images/watchAddress
 *
 * @param {string}   src
 * @param {Function} onStatus - Called at once, then at the end : see `helpers/images/watchImage`.
 * @returns {Function} Stops listening.
 *
 * @example
 * ```js
 * useLayoutEffect( () => watchAddress( icon , setStatus ) , [ icon ] ) ;
 * ```
 */
const watchAddress = ( src , onStatus ) =>
{
    const entry = addresses.get( src ) ?? read( src ) ;

    addresses.set( src , entry ) ;
    entry.listeners.add( onStatus ) ;
    onStatus( entry.status ) ;

    return () =>
    {
        entry.listeners.delete( onStatus ) ;

        if ( entry.status === FAILED && entry.listeners.size === 0 && addresses.get( src ) === entry )
        {
            addresses.delete( src ) ;
        }
    } ;
} ;

export default watchAddress ;
