/**
 * Why a `<video>` or an `<audio>` stopped, in words.
 *
 * 🚨 **`UNSUPPORTED` does not mean « unknown format ».** The tag gives the same
 * code to a format it cannot read, an address that answers `404` or `401`, and
 * a network that was down from the start : the file could not be opened, and
 * it says no more.
 *
 * @module helpers/players/mediaErrors
 *
 * @type {Readonly<{ ABORTED : string , DECODE : string , NETWORK : string , UNSUPPORTED : string }>}
 */
export const MEDIA_ERRORS = Object.freeze(
{
    ABORTED     : 'aborted' ,
    DECODE      : 'decode' ,
    NETWORK     : 'network' ,
    UNSUPPORTED : 'unsupported' ,
} ) ;
