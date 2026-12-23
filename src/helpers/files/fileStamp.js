import padTo2Digits from 'vegas-js-core/src/numbers/padTo2Digits' ;

/**
 * A date and a time for the name of a file that has none, in the time of the reader.
 * The names sort as the dates do, and no system refuses them.
 *
 * @module helpers/files/fileStamp
 *
 * @param {Date} [date]
 * @returns {string}
 *
 * @example
 * ```js
 * fileStamp( new Date( 2026 , 11 , 23 , 14 , 5 , 9 ) ) ; // 2026-12-23-140509
 * ```
 */
const fileStamp = ( date = new Date() ) => [
    date.getFullYear() ,
    padTo2Digits( date.getMonth() + 1 ) ,
    padTo2Digits( date.getDate() ) ,
    [ date.getHours() , date.getMinutes() , date.getSeconds() ].map( padTo2Digits ).join( '' ) ,
].join( '-' ) ;

export default fileStamp ;
