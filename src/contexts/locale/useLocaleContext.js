'use client' ;

import { use , useSyncExternalStore } from 'react' ;

import LocaleContext from './context' ;

const subscribe = () => () => {} ;

/**
 * The locale context, or `null` outside a `LocaleProvider`.
 *
 * A part of the page that arrives late takes the texts of the server first, as `useLangContext` does
 * for the language.
 *
 * @returns {?import('./context').LocaleContextValue}
 */
const useLocaleContext = () =>
{
    const context = use( LocaleContext ) ;

    const late = useSyncExternalStore( subscribe , () => false , () => !!context?.server ) ;

    return late ? { ...context , ...context.server } : context ;
} ;

export default useLocaleContext ;
