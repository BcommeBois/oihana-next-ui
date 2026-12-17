/**
 * Renders a tree under a real `LocaleProvider` (split mode, one language),
 * with the `LangContext` it needs.
 */
import React from 'react' ;

import LangContext    from '../../src/contexts/lang/context' ;
import LocaleProvider from '../../src/contexts/locale/provider' ;

/**
 * Wraps `children` in the providers, with `bundle` as the English locale.
 * @param {Object} bundle - The locale bundle.
 * @param {React.ReactNode} children - The tree to render.
 * @returns {React.ReactElement}
 */
export const withLocale = ( bundle , children ) => React.createElement
(
    LangContext ,
    { value : { lang : 'en' , languages : [ 'en' ] , setLang : () => {} } } ,
    React.createElement( LocaleProvider , { defaultLang : 'en' , i18n : { en : bundle } } , children ) ,
) ;
