/**
 * The name of a language, in the language of the reader.
 *
 * @module helpers/i18n/languageName
 *
 * @param {string} code - A language code : `fr`, `pt-BR`.
 * @param {string} [locale] - The language of the reader. Without it, each language is named in its own.
 * @returns {string} The name, or the code when nobody knows it.
 *
 * @example
 * ```js
 * languageName( 'en' , 'fr' ) ; // 'anglais'
 * languageName( 'en' ) ;        // 'English'
 * ```
 */
const languageName = ( code , locale = code ) =>
{
    try
    {
        return new Intl.DisplayNames( [ locale ] , { type : 'language' } ).of( code ) ?? code ;
    }
    catch
    {
        // A code that is not one of a language.
        return code ;
    }
} ;

export default languageName ;
