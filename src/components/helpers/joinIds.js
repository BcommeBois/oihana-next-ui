/**
 * The ids of an `aria-describedby` or an `aria-labelledby`, the missing ones left out.
 *
 * @module components/helpers/joinIds
 *
 * @param {...(string|false|null|undefined)} ids
 *
 * @returns {string|undefined} `undefined` without any : the attribute is then not written.
 *
 * @example
 * joinIds( 'terms' , error && 'terms-helper' ) // 'terms terms-helper', or 'terms' without an error
 */
const joinIds = ( ...ids ) => ids.filter( Boolean ).join( ' ' ) || undefined ;

export default joinIds ;
