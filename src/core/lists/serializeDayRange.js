import { RANGE_SEPARATOR } from './listSeparators' ;

/**
 * A range of days written back in one string — the opposite of
 * {@link module:core/lists/parseDayRange} : `'2026-07-01..2026-07-31'`,
 * `'2026-07-01..'`, `'..2026-07-31'`.
 *
 * @module core/lists/serializeDayRange
 *
 * @param {?{ from : ?string , to : ?string }} range
 * @param {Object} [options]
 * @param {string} [options.separator='..']
 *
 * @returns {?string} `null` when both bounds are missing — the caller then drops the parameter.
 *
 * @example
 * ```js
 * import serializeDayRange from 'oihana-next-ui/core/lists/serializeDayRange' ;
 *
 * serializeDayRange( { from : '2026-07-01' , to : null } ) ; // '2026-07-01..'
 * serializeDayRange( { from : null , to : null } ) ;         // null
 * ```
 */
const serializeDayRange = ( range , { separator = RANGE_SEPARATOR } = {} ) =>
{
    const from = typeof range?.from === 'string' ? range.from : '' ;
    const to   = typeof range?.to   === 'string' ? range.to   : '' ;

    return from === '' && to === '' ? null : `${ from }${ separator }${ to }` ;
} ;

export default serializeDayRange ;
