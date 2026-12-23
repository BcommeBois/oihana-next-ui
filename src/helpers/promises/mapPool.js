/**
 * `Promise.allSettled` over a list, a few at a time : a thousand photos opened at once
 * would take all the memory of a phone.
 *
 * @module helpers/promises/mapPool
 *
 * @param {Array} list
 * @param {Function} task - `( value , index ) => Promise`.
 * @param {number} [size=4] - How many at once.
 * @returns {Promise<Array<PromiseSettledResult>>} In the order of the list.
 *
 * @example
 * ```js
 * const results = await mapPool( files , file => resizeImage( file ) ) ;
 * ```
 */
const mapPool = async ( list , task , size = 4 ) =>
{
    const results = [] ;

    let next = 0 ;

    const work = async () =>
    {
        while ( next < list.length )
        {
            const index = next++ ;

            [ results[ index ] ] = await Promise.allSettled( [ ( async () => task( list[ index ] , index ) )() ] ) ;
        }
    } ;

    await Promise.all( Array.from( { length : Math.min( size , list.length ) } , work ) ) ;

    return results ;
} ;

export default mapPool ;
