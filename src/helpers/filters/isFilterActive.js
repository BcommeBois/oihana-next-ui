import isEmptyFilterValue from './isEmptyFilterValue' ;
import isSameFilterValue  from './isSameFilterValue' ;

import { REMOTE } from './filterTypes' ;

/**
 * Whether a criterion is applied.
 *
 * With a `defaultValue`, it is applied when its value differs from it : a sort
 * on its usual order is not a choice, and a toggle on by default is one once
 * off. An absent value is the default.
 *
 * @module helpers/filters/isFilterActive
 *
 * @param {Object} filter
 * @param {*}      [filter.defaultValue] - The value that does not count as a choice.
 * @param {string} [filter.type]         - A kind of `helpers/filters/filterTypes`. A `remote` one is read by its `id` : a label alone selects nothing.
 * @param {*}      [filter.value]        - The applied value.
 * @returns {boolean}
 *
 * @example
 * ```js
 * isFilterActive( { value : [ 'draft' ] } ) ;                             // true
 * isFilterActive( { value : { from : null , to : null } } ) ;             // false
 * isFilterActive( { value : 'recent' , defaultValue : 'recent' } ) ;      // false
 * isFilterActive( { type : 'remote' , value : { id : '' , label : '…' } } ) ; // false
 * ```
 */
const isFilterActive = ( { defaultValue , type , value } = {} ) =>
{
    const applied = type === REMOTE && value !== null && typeof value === 'object' ? value.id : value ;

    if ( defaultValue === undefined )
    {
        return !isEmptyFilterValue( applied ) ;
    }

    return applied !== null && applied !== undefined && !isSameFilterValue( applied , defaultValue ) ;
} ;

export default isFilterActive ;
