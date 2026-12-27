import isLocaleMap    from './isLocaleMap' ;
import pluralCategory from './pluralCategory' ;

/**
 * The form of a word or a sentence that suits a count, from a table of plural
 * forms `{ one , other , … }` keyed by the categories of `Intl.PluralRules`.
 *
 * The form of the count's category first, then `other`, then `fallback`. A
 * plain text has one form for every count : it is given back as it is.
 * Nothing is formatted : the form keeps its placeholders, for the caller to
 * fill.
 *
 * @module core/i18n/pluralForm
 *
 * @param {Object<string,string>|string} forms - `{ zero? , one? , two? , few? , many? , other }`, or one text for every count.
 * @param {number} count
 * @param {Object} [options]
 * @param {string} [options.lang]        - The language that decides the category (see {@link module:core/i18n/pluralCategory}).
 * @param {string} [options.fallback=''] - When `forms` has neither the category nor `other`.
 *
 * @returns {string}
 *
 * @example
 * ```js
 * import format     from 'vegas-js-core/src/strings/fastformat' ;
 * import pluralForm from 'oihana-next-ui/core/i18n/pluralForm' ;
 *
 * const forms = { one : '{0} média' , other : '{0} médias' } ;
 *
 * format( pluralForm( forms , 0 , { lang : 'fr' } ) , 0 ) ; // '0 média'
 * format( pluralForm( forms , 2 , { lang : 'fr' } ) , 2 ) ; // '2 médias'
 * ```
 */
const pluralForm = ( forms , count , { lang , fallback = '' } = {} ) =>
{
    if ( typeof forms === 'string' )
    {
        return forms ;
    }

    if ( !isLocaleMap( forms ) )
    {
        return fallback ;
    }

    const form = forms[ pluralCategory( count , lang ) ] ?? forms.other ;

    return typeof form === 'string' ? form : fallback ;
} ;

export default pluralForm ;
