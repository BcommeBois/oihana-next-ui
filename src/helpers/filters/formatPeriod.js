import format from 'vegas-js-core/src/strings/fastformat' ;

/**
 * The English last resort. `{0}` and `{1}` are the two days.
 * @type {Object<string, string>}
 */
export const PERIOD_TEXTS =
{
    between : '{0} – {1}' ,
    since   : 'Since {0}' ,
    until   : 'Until {0}' ,
} ;

/**
 * A period in words, for the chip of a criterion : two days, « since », « until »,
 * or a single day when both ends are the same.
 *
 * Pure : `useFilterFormat` binds it to the language on screen.
 *
 * @module helpers/filters/formatPeriod
 *
 * @param {?{ from : ?string , to : ?string }} period - ISO days, each optional.
 * @param {Object}   [options]
 * @param {Function} [options.formatDay] - `( iso ) => string`. Omitted, the ISO day as it is.
 * @param {Object<string, string>} [options.texts] - `between`, `since` and `until`, over the English ones.
 * @returns {string} `''` when the period has no end.
 *
 * @example
 * ```js
 * formatPeriod( { from : '2026-12-01' , to : null } ) ;         // 'Since 2026-12-01'
 * formatPeriod( { from : '2026-12-01' , to : '2026-12-23' } ) ; // '2026-12-01 – 2026-12-23'
 * ```
 */
const formatPeriod = ( period , { formatDay = String , texts } = {} ) =>
{
    const { from , to } = period ?? {} ;

    const { between , since , until } = { ...PERIOD_TEXTS , ...texts } ;

    if ( from && to )
    {
        return from === to ? formatDay( from ) : format( between , formatDay( from ) , formatDay( to ) ) ;
    }

    if ( from )
    {
        return format( since , formatDay( from ) ) ;
    }

    return to ? format( until , formatDay( to ) ) : '' ;
} ;

export default formatPeriod ;
