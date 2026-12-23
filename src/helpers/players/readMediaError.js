import { MEDIA_ERRORS } from './mediaErrors' ;

/**
 * The codes of `MediaError`, as the browser numbers them.
 * @type {Readonly<Object<number, string>>}
 */
const CODES = Object.freeze(
{
    1 : MEDIA_ERRORS.ABORTED ,
    2 : MEDIA_ERRORS.NETWORK ,
    3 : MEDIA_ERRORS.DECODE ,
    4 : MEDIA_ERRORS.UNSUPPORTED ,
} ) ;

/**
 * Reads the error of a `<video>` or an `<audio>`.
 *
 * @module helpers/players/readMediaError
 *
 * @param {?MediaError} error - `element.error`.
 * @returns {?{ code : string , detail : string }} `detail` is the browser's own message, for a log and not for a reader ; often empty.
 */
const readMediaError = error =>
{
    if ( !error )
    {
        return null ;
    }

    return { code : CODES[ error.code ] ?? MEDIA_ERRORS.UNSUPPORTED , detail : error.message ?? '' } ;
} ;

export default readMediaError ;
