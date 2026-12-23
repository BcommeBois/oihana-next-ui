/**
 * Keeps a number and its unit on the same line.
 * @type {string}
 */
const NO_BREAK_SPACE = '\u00a0' ;

/**
 * Two bounds as a short text, for the chip of a criterion : `50 – 200`, `≥ 50`,
 * `≤ 200`, or a single number when both are the same.
 *
 * Pure : `useFilterFormat` binds it to the language on screen.
 *
 * @module helpers/filters/formatRange
 *
 * @param {?{ min : ?number , max : ?number }} range - Each bound is optional ; `0` is one.
 * @param {Object}   [options]
 * @param {Function} [options.format] - `( value ) => string`. Omitted, the bare number.
 * @param {string}   [options.unit]   - Written once, after the numbers.
 * @returns {string} `''` when the range has no bound.
 *
 * @example
 * ```js
 * formatRange( { min : 50 , max : 200 } , { unit : 'px' } ) ; // '50 – 200 px'
 * formatRange( { min : 0 , max : null } ) ;                   // '≥ 0'
 * ```
 */
const formatRange = ( range , { format = String , unit } = {} ) =>
{
    const min = range?.min ?? null ;
    const max = range?.max ?? null ;

    let text = '' ;

    if ( min !== null && max !== null )
    {
        text = min === max ? format( min ) : `${ format( min ) } – ${ format( max ) }` ;
    }
    else if ( min !== null )
    {
        text = `≥ ${ format( min ) }` ;
    }
    else if ( max !== null )
    {
        text = `≤ ${ format( max ) }` ;
    }

    return text && unit ? `${ text }${ NO_BREAK_SPACE }${ unit }` : text ;
} ;

export default formatRange ;
