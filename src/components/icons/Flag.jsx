import 'flag-icons/css/flag-icons.min.css'

import { MdLanguage } from 'react-icons/md' ;

import languageFlag from '../../helpers/i18n/languageFlag' ;

import cn from '../../themes/helpers/cn' ;

/**
 * Flag — the flag of a language, or of a country.
 *
 * A language is shown under the flag of its country : `sv` gives Sweden. One
 * that has no flag gets a globe.
 *
 * @module components/icons/Flag
 *
 * @param {Object}  props
 * @param {?string} [props.country]       - A country, ISO 3166-1 alpha-2 (`se`), or a name of `flag-icons` (`es-ct`). Wins over `lang`.
 * @param {?string} [props.lang]          - A language : `fr`, `sv`, `pt-BR`.
 * @param {boolean} [props.squared=false] - 1:1 in place of 4:3.
 *
 * @example
 * ```jsx
 * <Flag lang="sv" />
 * <Flag country="se" />
 * ```
 */
const Flag = ( { country , lang , squared = false } ) =>
{
    const code = country ? country.toLowerCase() : languageFlag( lang ) ;
    const name = country || lang ;

    if ( !code )
    {
        return <MdLanguage aria-label={ name } className="text-base-content/60" role="img" size="1.2em" /> ;
    }

    return <span aria-label={ name } className={ cn( 'fi' , `fi-${ code }` , { fis : squared } ) } role="img" /> ;
} ;

Flag.displayName = 'Flag' ;

export default Flag ;
