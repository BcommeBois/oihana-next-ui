'use client' ;

/**
 * The letters a date field writes its expected shape with — `JJ/MM/AAAA` in
 * French — read at `components.dates.letters`.
 *
 * @module hooks/useDateLetters
 *
 * @returns {{ day? : string , month? : string , year? : string }|undefined} `undefined` without a translation : the English ones apply.
 *
 * @example
 * ```js
 * const letters = useDateLetters() ;
 *
 * getDatePlaceholder( { letters , mode : 'dd/mm/yyyy' } ) ; // 'JJ/MM/AAAA'
 * ```
 */

import useI18n from '../contexts/locale/useI18n' ;

const useDateLetters = () => useI18n( 'components.dates.letters' , null , false ) ?? undefined ;

export default useDateLetters ;
