import isEmptyFilterValue from './isEmptyFilterValue' ;
import isFilterActive     from './isFilterActive' ;

import { RANGE } from './filterTypes' ;

/**
 * How many choices a criterion applies : one by selected option, one by bounded
 * field of a range, one for anything else. It is the number its button shows.
 *
 * @module helpers/filters/countFilterChoices
 *
 * @param {Object} filter - See `helpers/filters/isFilterActive`.
 * @returns {number} `0` when the criterion is not applied.
 *
 * @example
 * ```js
 * countFilterChoices( { value : [ 'draft' , 'sent' ] } ) ;                   // 2
 * countFilterChoices( { type : 'period' , value : { from : '2026-01-01' } } ) ; // 1
 * ```
 */
const countFilterChoices = filter =>
{
    if ( !isFilterActive( filter ) )
    {
        return 0 ;
    }

    const { type , value } = filter ;

    if ( Array.isArray( value ) )
    {
        return Math.max( 1 , value.length ) ;
    }

    if ( type === RANGE )
    {
        return Math.max( 1 , Object.values( value ).filter( range => !isEmptyFilterValue( range ) ).length ) ;
    }

    return 1 ;
} ;

export default countFilterChoices ;
