import isIsoDay from '../date/isIsoDay' ;

import { RANGE_SEPARATOR } from './listSeparators' ;

/**
 * A range of days written in one string — `'2026-07-01..2026-07-31'` — read
 * as `{ from , to }`. Either bound may be missing (`'2026-07-01..'`,
 * `'..2026-07-31'`) ; one that is not a real day is read as missing.
 *
 * A range whose end comes before its start is returned as it is : it is a
 * question with no answer, and swapping the bounds would hide the mistake.
 *
 * @module core/lists/parseDayRange
 *
 * @param {*}      raw
 * @param {Object} [options]
 * @param {string} [options.separator='..']
 *
 * @returns {{ from : ?string , to : ?string }}
 *
 * @example
 * ```js
 * import parseDayRange from 'oihana-next-ui/core/lists/parseDayRange' ;
 *
 * parseDayRange( '2026-07-01..2026-07-31' ) ; // { from : '2026-07-01' , to : '2026-07-31' }
 * parseDayRange( '..2026-07-31' ) ;           // { from : null , to : '2026-07-31' }
 * parseDayRange( '2026-02-30..' ) ;           // { from : null , to : null }
 * ```
 */
const parseDayRange = ( raw , { separator = RANGE_SEPARATOR } = {} ) =>
{
    if ( typeof raw !== 'string' || raw === '' )
    {
        return { from : null , to : null } ;
    }

    const [ rawFrom = '' , rawTo = '' ] = raw.split( separator ) ;

    const from = rawFrom.trim() ;
    const to   = rawTo.trim() ;

    return {
        from : isIsoDay( from ) ? from : null ,
        to   : isIsoDay( to ) ? to : null ,
    } ;
} ;

export default parseDayRange ;
