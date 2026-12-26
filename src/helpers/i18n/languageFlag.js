/**
 * The languages whose flag is not the one of the country `Intl` gives them :
 * English is not shown under the flag of the United States.
 * @type {Readonly<Object<string, string>>}
 */
const FLAGS = Object.freeze(
{
    ar : 'arab' ,
    ca : 'es-ct' ,
    cy : 'gb-wls' ,
    en : 'gb' ,
    eu : 'es-pv' ,
    pt : 'pt' ,
} ) ;

/**
 * What a country looks like : `BR`, and not `419`, a part of the world.
 * @type {RegExp}
 */
const COUNTRY = /^[a-z]{2}$/ ;

/**
 * The flag of a language, as `flag-icons` names it.
 *
 * 🚨 **A language code is not a country code** : `sv` is Swedish and El Salvador,
 * `ar` is Arabic and Argentina.
 *
 * @module helpers/i18n/languageFlag
 *
 * @param {?string} lang - The language : `sv`, `pt-BR`. A region it names wins.
 * @returns {?string} `null` when the language has no flag.
 *
 * @example
 * ```js
 * languageFlag( 'sv' ) ;    // 'se'
 * languageFlag( 'en' ) ;    // 'gb'
 * languageFlag( 'pt-BR' ) ; // 'br'
 * languageFlag( 'eo' ) ;    // null
 * ```
 */
const languageFlag = lang =>
{
    try
    {
        const locale = new Intl.Locale( lang ) ;

        if ( !locale.region && Object.hasOwn( FLAGS , locale.language ) )
        {
            return FLAGS[ locale.language ] ;
        }

        const country = locale.maximize().region?.toLowerCase() ?? '' ;

        return COUNTRY.test( country ) ? country : null ;
    }
    catch
    {
        return null ;
    }
} ;

export default languageFlag ;
