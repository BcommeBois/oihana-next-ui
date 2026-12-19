import isLocaleMap from './isLocaleMap' ;

/**
 * The state of a translated field in a form, turned into the full table to
 * send : every language present, an empty one as `null`.
 *
 * The opposite of {@link module:core/i18n/seedLocales}. Sending every language
 * — not only the ones filled — is what clears a language the reader emptied.
 *
 * @module core/i18n/fillLocales
 *
 * @param {*}             map       - The state of the form.
 * @param {Array<string>} languages - The languages of the form.
 * @param {Object}  [options]
 * @param {boolean} [options.trim=true] - Remove the spaces around each text first ; a text of spaces alone is then empty.
 *
 * @returns {Object<string,string|null>}
 *
 * @example
 * ```js
 * import fillLocales from 'oihana-next-ui/core/i18n/fillLocales' ;
 *
 * fillLocales( { fr : ' Bois ' , en : '' } , [ 'fr' , 'en' ] ) ;                    // { fr : 'Bois' , en : null }
 * fillLocales( { fr : ' Bois ' } , [ 'fr' , 'en' ] , { trim : false } ) ;           // { fr : ' Bois ' , en : null }
 * ```
 */
const fillLocales = ( map , languages , { trim = true } = {} ) =>
{
    const full = {} ;
    const from = isLocaleMap( map ) ? map : {} ;

    for ( const lang of Array.isArray( languages ) ? languages : [] )
    {
        const raw   = typeof from[ lang ] === 'string' ? from[ lang ] : '' ;
        const value = trim ? raw.trim() : raw ;

        full[ lang ] = value === '' ? null : value ;
    }

    return full ;
} ;

export default fillLocales ;
