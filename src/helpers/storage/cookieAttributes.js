/**
 * What every cookie of the library is written with, after its name, its value and its age.
 *
 * `Secure` on an `https` page only : the browser then never sends the cookie to an `http`
 * address. On an `http` page, a local one for example, it would refuse to write it.
 *
 * @module helpers/storage/cookieAttributes
 *
 * @returns {string}
 *
 * @example
 * ```js
 * cookieAttributes() ; // ;path=/;SameSite=Lax;Secure
 * ```
 */
const cookieAttributes = () => `;path=/;SameSite=Lax${ globalThis.location?.protocol === 'https:' ? ';Secure' : '' }` ;

export default cookieAttributes ;
