/**
 * The name GitHub gives to a heading, for a link to lead there : in lower case, without its
 * punctuation, a hyphen for each space.
 *
 * @module helpers/markdown/headingSlug
 *
 * @param {string} text - The text of the heading.
 * @param {( name : string ) => boolean} [isTaken] - Whether another place has this name : the second `usage` is `usage-1`.
 * @returns {string}
 *
 * @example
 * ```js
 * headingSlug( 'Éviter les pièges, en bref !' ) ; // éviter-les-pièges-en-bref-
 * ```
 */
const headingSlug = ( text , isTaken ) =>
{
    const slug = String( text ?? '' ).toLowerCase().replace( /[^\p{L}\p{M}\p{Nd}\p{Nl}\p{Pc}\- ]/gu , '' ).replaceAll( ' ' , '-' ) ;

    let name = slug ;

    for ( let i = 1 ; slug && isTaken?.( name ) ; i++ )
    {
        name = `${ slug }-${ i }` ;
    }

    return name ;
} ;

export default headingSlug ;
