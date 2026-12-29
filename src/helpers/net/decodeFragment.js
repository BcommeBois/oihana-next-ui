/**
 * The place an address names after its `#`, readable : `%C3%A9t%C3%A9` gives `été`. A text badly
 * encoded is given back as it is.
 *
 * @module helpers/net/decodeFragment
 *
 * @param {string} fragment - Without its `#`.
 * @returns {string}
 */
const decodeFragment = fragment =>
{
    try
    {
        return decodeURIComponent( fragment ) ;
    }
    catch
    {
        return fragment ;
    }
} ;

export default decodeFragment ;
