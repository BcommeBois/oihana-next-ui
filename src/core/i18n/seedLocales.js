import isLocaleMap from './isLocaleMap' ;

/**
 * The starting state of a translated field in a form : one string per
 * language, `''` for a language with no text — so that every input is
 * controlled from the first render.
 *
 * @module core/i18n/seedLocales
 *
 * @param {*}             map       - The stored table (or nothing, for a new record).
 * @param {Array<string>} languages - The languages of the form.
 *
 * @returns {Object<string,string>}
 *
 * @example
 * ```js
 * import seedLocales from 'oihana-next-ui/core/i18n/seedLocales' ;
 *
 * seedLocales( { fr : 'Bois' , en : null } , [ 'fr' , 'en' ] ) ; // { fr : 'Bois' , en : '' }
 * seedLocales( undefined , [ 'fr' , 'en' ] ) ;                   // { fr : '' , en : '' }
 * ```
 */
const seedLocales = ( map , languages ) =>
{
    const seed = {} ;
    const from = isLocaleMap( map ) ? map : {} ;

    for ( const lang of Array.isArray( languages ) ? languages : [] )
    {
        seed[ lang ] = typeof from[ lang ] === 'string' ? from[ lang ] : '' ;
    }

    return seed ;
} ;

export default seedLocales ;
