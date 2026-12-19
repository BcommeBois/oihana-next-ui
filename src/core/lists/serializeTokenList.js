import { LIST_SEPARATOR } from './listSeparators' ;

/**
 * A list written back in one string — the opposite of
 * {@link module:core/lists/parseTokenList}. Empty items are left out.
 *
 * @module core/lists/serializeTokenList
 *
 * @param {Array<string|number>} tokens
 * @param {Object} [options]
 * @param {string} [options.separator=',']
 *
 * @returns {string} `''` for an empty list or anything that is not an array — the caller then drops the parameter.
 *
 * @example
 * ```js
 * import serializeTokenList from 'oihana-next-ui/core/lists/serializeTokenList' ;
 *
 * serializeTokenList( [ 'paid' , 'late' ] ) ; // 'paid,late'
 * serializeTokenList( [] ) ;                  // ''
 * ```
 */
const serializeTokenList = ( tokens , { separator = LIST_SEPARATOR } = {} ) =>
{
    if ( !Array.isArray( tokens ) )
    {
        return '' ;
    }

    return tokens
        .filter( token => ( typeof token === 'string' && token !== '' ) || Number.isFinite( token ) )
        .join( separator ) ;
} ;

export default serializeTokenList ;
