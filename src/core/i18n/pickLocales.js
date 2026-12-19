import isLocaleMap from './isLocaleMap' ;

/**
 * A table of translations cut down to what may be sent : the languages
 * allowed, each one a string or `null` (`null` clears the language).
 *
 * What a form posts is not trusted : a language the app does not speak, or a
 * value that is neither a string nor `null`, is dropped. A language left out
 * of `map` stays left out — a partial update changes only the languages it
 * names. Strings are kept as they are, spaces included.
 *
 * @module core/i18n/pickLocales
 *
 * @param {*}             map       - The table received.
 * @param {Array<string>} languages - The languages allowed.
 *
 * @returns {Object<string,string|null>|undefined} `undefined` when nothing is left, so that the caller can leave the key out.
 *
 * @example
 * ```js
 * import pickLocales from 'oihana-next-ui/core/i18n/pickLocales' ;
 *
 * pickLocales( { fr : 'Bois' , en : null , de : 'Holz' , it : 3 } , [ 'fr' , 'en' ] ) ; // { fr : 'Bois' , en : null }
 * pickLocales( { de : 'Holz' } , [ 'fr' , 'en' ] ) ;                                   // undefined
 *
 * const description = pickLocales( patch.description , languages ) ;
 * if ( description )
 * {
 *     body.description = description ;
 * }
 * ```
 */
const pickLocales = ( map , languages ) =>
{
    if ( !isLocaleMap( map ) || !Array.isArray( languages ) )
    {
        return undefined ;
    }

    const picked = {} ;

    for ( const lang of languages )
    {
        if ( !Object.hasOwn( map , lang ) )
        {
            continue ;
        }

        const value = map[ lang ] ;

        if ( value === null || typeof value === 'string' )
        {
            picked[ lang ] = value ;
        }
    }

    return Object.keys( picked ).length > 0 ? picked : undefined ;
} ;

export default pickLocales ;
