import isLocaleMap from './isLocaleMap' ;

/**
 * Whether a translated field holds no text in any of the languages — spaces
 * alone count as no text.
 *
 * @module core/i18n/isEmptyLocales
 *
 * @param {*}             map       - The table, or the state of a form.
 * @param {Array<string>} languages - The languages looked at.
 *
 * @returns {boolean} `true` for anything that is not a table.
 *
 * @example
 * ```js
 * import isEmptyLocales from 'oihana-next-ui/core/i18n/isEmptyLocales' ;
 *
 * isEmptyLocales( { fr : '  ' , en : null } , [ 'fr' , 'en' ] ) ; // true
 * isEmptyLocales( { fr : '' , en : 'Wood' } , [ 'fr' , 'en' ] ) ; // false
 * isEmptyLocales( { de : 'Holz' } , [ 'fr' , 'en' ] ) ;           // true — German is not looked at
 * ```
 */
const isEmptyLocales = ( map , languages ) =>
{
    if ( !isLocaleMap( map ) || !Array.isArray( languages ) )
    {
        return true ;
    }

    return languages.every( lang => typeof map[ lang ] !== 'string' || map[ lang ].trim() === '' ) ;
} ;

export default isEmptyLocales ;
