import { LIST_SEPARATOR } from './listSeparators' ;

/**
 * The default reading of an item : trimmed, an empty one left out.
 *
 * @param {string} part
 * @returns {?string}
 */
const trimmed = part => part.trim() || null ;

/**
 * A list written in one string — `'paid,late'` — read as an array : each item
 * read by `normalize`, the ones it refuses left out, no item twice, in the
 * order written, at most `max`.
 *
 * `normalize` is where each list keeps its own rule : digits only, a code from
 * a known set, a lower-cased word… It returns the item kept, or `null`,
 * `undefined` or `''` to leave it out.
 *
 * @module core/lists/parseTokenList
 *
 * @param {*}      raw - Anything but a string gives `[]`.
 * @param {Object} [options]
 * @param {string} [options.separator=',']
 * @param {function(string):?*} [options.normalize] - Trims and leaves out an empty item when not given.
 * @param {number} [options.max] - The most items kept ; the first ones win. No limit when left out.
 *
 * @returns {Array<*>}
 *
 * @example
 * ```js
 * import parseTokenList from 'oihana-next-ui/core/lists/parseTokenList' ;
 *
 * parseTokenList( 'paid, late,,paid' ) ;                       // [ 'paid' , 'late' ]
 * parseTokenList( '12,x,7' , { normalize : part => /^\d+$/.test( part ) ? part : null } ) ; // [ '12' , '7' ]
 * parseTokenList( 'a,b,c' , { max : 1 } ) ;                    // [ 'a' ]
 * ```
 */
const parseTokenList = ( raw , { separator = LIST_SEPARATOR , normalize = trimmed , max } = {} ) =>
{
    if ( typeof raw !== 'string' || raw === '' )
    {
        return [] ;
    }

    const limit  = Number.isInteger( max ) && max >= 0 ? max : Number.POSITIVE_INFINITY ;
    const tokens = [] ;

    for ( const part of raw.split( separator ) )
    {
        if ( tokens.length >= limit )
        {
            break ;
        }

        const token = normalize( part ) ;

        if ( token !== null && token !== undefined && token !== '' && !tokens.includes( token ) )
        {
            tokens.push( token ) ;
        }
    }

    return tokens ;
} ;

export default parseTokenList ;
