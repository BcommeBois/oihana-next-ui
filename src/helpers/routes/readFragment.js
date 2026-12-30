/**
 * The part of the page named by the address, what follows the `#`, or an empty string.
 *
 * @module helpers/routes/readFragment
 *
 * @returns {string}
 *
 * @example
 * ```js
 * readFragment() ; // 'éviter-les-pièges', for `/guide#%C3%A9viter-les-pi%C3%A8ges`
 * ```
 */
const readFragment = () =>
{
    const name = window.location.hash.slice( 1 ) ;

    try
    {
        return decodeURIComponent( name ) ;
    }
    catch
    {
        // Badly written : read as it is.
        return name ;
    }
} ;

export default readFragment ;
