/**
 * One `Intl.PluralRules` per language, built once.
 *
 * @type {Map<string,Intl.PluralRules>}
 */
const RULES = new Map() ;

/**
 * The plural category of a count in a language, as `Intl.PluralRules` gives
 * it : `'zero'`, `'one'`, `'two'`, `'few'`, `'many'` or `'other'`.
 *
 * `count === 1` is the English rule, and only the English one : in French, 0
 * takes the singular (« 0 média ») ; Polish has three forms, Arabic six. The
 * language decides.
 *
 * @module core/i18n/pluralCategory
 *
 * @param {number} count
 * @param {string} [lang] - A BCP 47 tag (`'fr'`, `'en-GB'`) ; the machine's language when left out.
 *
 * @returns {string} `'one'` for 1 and `'other'` for the rest when the language is not known to the machine.
 *
 * @example
 * ```js
 * import pluralCategory from 'oihana-next-ui/core/i18n/pluralCategory' ;
 *
 * pluralCategory( 0 , 'fr' ) ; // 'one'
 * pluralCategory( 0 , 'en' ) ; // 'other'
 * pluralCategory( 3 , 'pl' ) ; // 'few'
 * ```
 */
const pluralCategory = ( count , lang ) =>
{
    const tag = typeof lang === 'string' && lang !== '' ? lang : undefined ;

    try
    {
        const name = tag ?? '' ;

        let rules = RULES.get( name ) ;

        if ( !rules )
        {
            rules = new Intl.PluralRules( tag ) ;
            RULES.set( name , rules ) ;
        }

        return rules.select( count ) ;
    }
    catch
    {
        return count === 1 ? 'one' : 'other' ;
    }
} ;

export default pluralCategory ;
