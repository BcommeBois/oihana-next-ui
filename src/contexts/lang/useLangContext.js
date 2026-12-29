'use client' ;

import { use , useSyncExternalStore } from 'react' ;

import LangContext   from './context' ;
import hasServerLang from './hasServerLang' ;

const subscribe = () => () => {} ;

/**
 * The language context, or `null` outside a `LangProvider`.
 *
 * A part of the page that arrives late, under a `Suspense`, is written in the language of the server.
 * The reader may have been given another one since : this part takes the first, then the second at once,
 * so that React finds the text it expects.
 *
 * @returns {?import('./context').LangContextValue}
 */
const useLangContext = () =>
{
    const context = use( LangContext ) ;

    const lang = useSyncExternalStore( subscribe , () => context?.lang , () => hasServerLang( context ) ? context.serverLang : context?.lang ) ;

    return !context || lang === context.lang ? context : { ...context , lang , readerLang : lang } ;
} ;

export default useLangContext ;
