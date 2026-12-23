import shiftLike from './shiftLike' ;

const MINUTE = 60_000 ;

/** The length proposed when a range has none, in minutes. */
export const DEFAULT_RANGE_DURATION = 60 ;

const isAfter = ( date , other ) => date.getTime() > other.getTime() ;

const clamp = ( date , min , max ) =>
{
    if ( date && min && isAfter( min , date ) )
    {
        return min ;
    }

    return date && max && isAfter( date , max ) ? max : date ;
} ;

/**
 * Moves one end of a range, and the other when it has to follow.
 *
 * **The start carries the range, the end changes its length** :
 *
 * - a new start takes the end along, so the length stays ;
 * - a new end after the start changes the length alone ;
 * - a new end on the start, or before it, takes the start back, so the length stays ;
 * - an end that is missing is proposed `duration` minutes after the start.
 *
 * Call it once per gesture, with the range as it stood before : called at each key
 * typed, it would move the other end each time.
 *
 * Both ends stay between `min` and `max`. A range stopped by one of them can end up
 * with no length : the caller has to check that the end follows the start.
 *
 * @module helpers/date/moveDateTimeRange
 *
 * @param {{ start : ?Date , end : ?Date }} range - The range before the gesture.
 * @param {{ start? : ?Date , end? : ?Date }} change - The end that moves, one of the two. `null` empties it.
 * @param {Object}  [options]
 * @param {boolean} [options.adjust=true] - `false` : the other end never moves. A missing one is still proposed.
 * @param {?number} [options.duration=60] - Minutes of a range that has no length yet ; `null` proposes nothing.
 * @param {?Date}   [options.max]
 * @param {?Date}   [options.min]
 *
 * @returns {{ start : ?Date , end : ?Date }}
 *
 * @example
 * ```js
 * // 14:00 → 15:00
 * moveDateTimeRange( range , { start : at( '14:30' ) } ) ; // 14:30 → 15:30
 * moveDateTimeRange( range , { end   : at( '16:00' ) } ) ; // 14:00 → 16:00
 * moveDateTimeRange( range , { end   : at( '13:00' ) } ) ; // 12:00 → 13:00
 * ```
 */
const moveDateTimeRange = ( range , change , { adjust = true , duration = DEFAULT_RANGE_DURATION , max , min } = {} ) =>
{
    const { start = null , end = null } = range ?? {} ;

    const hasLength   = Boolean( start && end && isAfter( end , start ) ) ;
    const hasDuration = duration !== null && duration > 0 ;

    if ( 'start' in change )
    {
        const next = clamp( change.start , min , max ) ;

        if ( !next )
        {
            return { start : null , end } ;
        }

        const proposed = hasDuration ? new Date( next.getTime() + duration * MINUTE ) : end ;

        if ( !end )
        {
            return { start : next , end : clamp( proposed , min , max ) } ;
        }

        if ( !adjust )
        {
            return { start : next , end } ;
        }

        if ( hasLength )
        {
            return { start : next , end : clamp( shiftLike( next , start , end ) , min , max ) } ;
        }

        return { start : next , end : isAfter( end , next ) ? end : clamp( proposed , min , max ) } ;
    }

    const next = clamp( change.end ?? null , min , max ) ;

    if ( !next || !start || !adjust || isAfter( next , start ) )
    {
        return { start , end : next } ;
    }

    if ( hasLength )
    {
        return { start : clamp( shiftLike( next , end , start ) , min , max ) , end : next } ;
    }

    return { start : hasDuration ? clamp( new Date( next.getTime() - duration * MINUTE ) , min , max ) : start , end : next } ;
} ;

export default moveDateTimeRange ;
