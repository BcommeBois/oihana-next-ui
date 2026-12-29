/**
 * Whether a language context says in which language the server wrote : the one of a `LangProvider` does,
 * even to say that there was none. One made from it with another `lang`, for a section in another
 * language, does not : the server wrote it in this `lang`.
 *
 * @module contexts/lang/hasServerLang
 *
 * @param {?import('./context').LangContextValue} context
 * @returns {boolean}
 */
const hasServerLang = context => !!context && 'serverLang' in context && ( !( 'readerLang' in context ) || context.readerLang === context.lang ) ;

export default hasServerLang ;
