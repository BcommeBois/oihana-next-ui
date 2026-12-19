/**
 * A reducer that adds a value to a sum when it is a finite number, and keeps
 * the sum `null` until one is — the rule of {@link module:core/numbers/sumFinite},
 * for a `reduce` or a sum carried across rows.
 *
 * @module core/numbers/addFinite
 *
 * @param {?number} sum   - The sum so far, `null` while nothing was added.
 * @param {*}       value
 *
 * @returns {?number}
 *
 * @example
 * ```js
 * import addFinite from 'oihana-next-ui/core/numbers/addFinite' ;
 *
 * [ 4 , null , 6 ].reduce( addFinite , null ) ; // 10
 * [ null , NaN ].reduce( addFinite , null ) ;   // null
 * ```
 */
const addFinite = ( sum , value ) =>
{
    if ( !Number.isFinite( value ) )
    {
        return sum ;
    }

    return ( Number.isFinite( sum ) ? sum : 0 ) + value ;
} ;

export default addFinite ;
