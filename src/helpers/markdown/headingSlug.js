/**
 * The name GitHub gives to a heading, for a link to lead there : in lower case, without its
 * punctuation, a hyphen for each space.
 *
 * @module helpers/markdown/headingSlug
 *
 * @param {string} text - The text of the heading.
 * @returns {string}
 *
 * @example
 * ```js
 * headingSlug( 'Éviter les pièges, en bref !' ) ; // éviter-les-pièges-en-bref-
 * ```
 */
const headingSlug = text => String( text ?? '' ).toLowerCase().replace( /[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu , '' ).replaceAll( ' ' , '-' ) ;

export default headingSlug ;
