/**
 * Whether two values of a criterion filter the same way. The order of a list
 * does not matter, and a missing part equals an empty one.
 *
 * @module helpers/filters/isSameFilterValue
 *
 * @param {*} a
 * @param {*} b
 * @returns {boolean}
 *
 * @example
 * ```js
 * isSameFilterValue( [ 'a' , 'b' ] , [ 'b' , 'a' ] ) ;                          // true
 * isSameFilterValue( { from : '2026-01-01' } , { from : '2026-01-01' , to : null } ) ; // true
 * ```
 */
const isSameFilterValue = ( a , b ) =>
{
    if ( Array.isArray( a ) && Array.isArray( b ) )
    {
        return a.length === b.length && a.every( item => b.includes( item ) ) ;
    }

    if ( a && b && typeof a === 'object' && typeof b === 'object' )
    {
        return [ ...new Set( [ ...Object.keys( a ) , ...Object.keys( b ) ] ) ]
            .every( key => isSameFilterValue( a[ key ] ?? null , b[ key ] ?? null ) ) ;
    }

    return a === b ;
} ;

export default isSameFilterValue ;
