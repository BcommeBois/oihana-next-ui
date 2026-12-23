'use client' ;

/**
 * The texts of the chips of a period and of a range, in the language on screen.
 *
 * The words come from the `period` block of `components.filter` ; a criterion
 * changes them with its own bundle at `path` (« Delivered since {0} »).
 *
 * @module components/filters/useFilterFormat
 */

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDateFormat   from '../../hooks/useDateFormat' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;

import formatPeriod from '../../helpers/filters/formatPeriod' ;
import formatRange  from '../../helpers/filters/formatRange' ;

/**
 * The i18n path of the words of a period.
 * @type {string}
 */
const PERIOD_PATH = 'components.filter.period' ;

/**
 * How a day is written : `Dec 1, 2026`, `1 déc. 2026`.
 * @type {string}
 */
export const DAY_PATTERN = 'll' ;

/**
 * @param {string} [path] - The criterion's own bundle : `between`, `since`, `until`.
 * @returns {{
 *   formatPeriod : ( period: ?{ from: ?string , to: ?string } , options?: { pattern?: string } ) => string ,
 *   formatRange  : ( range: ?{ min: ?number , max: ?number } , options?: { format?: Function , number?: Intl.NumberFormatOptions , unit?: string } ) => string
 * }}
 *
 * @example
 * ```jsx
 * const { formatPeriod , formatRange } = useFilterFormat() ;
 *
 * formatPeriod( { from : '2026-12-01' } ) ;                                           // 'Since Dec 1, 2026'
 * formatRange( { min : 50 } , { number : { style : 'currency' , currency : 'EUR' } } ) ; // '≥ €50.00'
 * formatRange( { min : 800 , max : 1200 } , { unit : 'px' } ) ;                       // '800 – 1,200 px'
 * ```
 */
const useFilterFormat = ( path ) =>
{
    const family = useI18n( PERIOD_PATH , NO_LOCALE , false ) ?? NO_LOCALE ;
    const own    = useI18n( path ?? PERIOD_PATH , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatDate }   = useDateFormat() ;
    const { formatNumber } = useNumberFormat() ;

    return {
        formatPeriod : ( period , { pattern = DAY_PATTERN } = {} ) => formatPeriod( period ,
        {
            // A day that cannot be read is shown as received, never as a blank.
            formatDay : day => formatDate( day , { pattern } ) ?? String( day ) ,
            texts     : { ...family , ...own } ,
        } ) ,
        formatRange : ( range , { format , number , unit } = {} ) => formatRange( range ,
        {
            // A bound read from an address is still a text.
            format : format ?? ( value => formatNumber( Number( value ) , number ) ) ,
            unit ,
        } ) ,
    } ;
} ;

export default useFilterFormat ;
