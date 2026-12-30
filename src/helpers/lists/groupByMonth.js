import formatDate from '../date/formatDate' ;

/**
 * Entries under their month, for an index beside a journal : the short name is written,
 * and the bubble says the month and its year.
 *
 * Months come in the order they are met : sort the entries first. One without a date that
 * can be read is left out. A day that does not exist is read as dayjs does : « 2026-02-31 »
 * is in March.
 *
 * As for {@link module:helpers/date/formatDate}, name the time zone, and load the dayjs
 * locale of `lang`.
 *
 * @module helpers/lists/groupByMonth
 *
 * @template T
 * @param {T[]} [entries]
 * @param {Object} [options]
 * @param {string} [options.lang] - The language of the names (`fr`).
 * @param {string} [options.pattern='MMM'] - The dayjs pattern of what is written : `MMM YY` over several years.
 * @param {string} [options.prefix='month'] - Put before each month, in the `id` of its group.
 * @param {( entry : T ) => string|number|Date} [options.read] - The date of an entry, its `date` by default.
 * @param {string} [options.timeZone] - An IANA zone (`Europe/Paris`).
 * @returns {{ entries : T[] , hint : string , id : string , label : string }[]}
 *
 * @example
 * ```js
 * groupByMonth( [ { date : '2026-03-04' } ] , { lang : 'fr' , timeZone : 'Europe/Paris' } ) ;
 * // [ { id : 'month-2026-03' , label : 'mars' , hint : 'mars 2026' , entries : [ … ] } ]
 * ```
 */
const groupByMonth = ( entries , { lang , pattern = 'MMM' , prefix = 'month' , read = entry => entry?.date , timeZone } = {} ) =>
{
    const groups = new Map() ;

    for ( const entry of entries ?? [] )
    {
        const date  = read( entry ) ;
        const month = formatDate( date , 'en' , { pattern : 'YYYY-MM' , timeZone } ) ;

        if ( month === null )
        {
            continue ;
        }

        if ( !groups.has( month ) )
        {
            groups.set( month ,
            {
                entries : [] ,
                hint    : formatDate( date , lang , { pattern : 'MMMM YYYY' , timeZone } ) ,
                id      : `${ prefix }-${ month }` ,
                label   : formatDate( date , lang , { pattern , timeZone } ) ,
            } ) ;
        }

        groups.get( month ).entries.push( entry ) ;
    }

    return [ ...groups.values() ] ;
} ;

export default groupByMonth ;
