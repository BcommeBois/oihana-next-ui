import daysInMonthOf from 'vegas-js-core/src/date/daysInMonth' ;

import { DD_MM_YYYY } from './dateModes' ;

/** The range of each part of a date, and what its first digit may be. */
const DATE_SEGMENTS =
{
    d : { max : 31   , min : 1    , first : /[0-3]/ } ,
    m : { max : 12   , min : 1    , first : /[0-1]/ } ,
    y : { max : null , min : null , first : /\d/ } ,
} ;

/** The year read while none is typed : a leap one, so that a 29/02 can be typed first. */
const YEAR_UNKNOWN = 2000 ;

/** `month` from 1 to 12. */
const daysInMonth = ( month , year ) => daysInMonthOf( year ?? YEAR_UNKNOWN , month - 1 ) ;

const pad = number => String( number ).padStart( 2 , '0' ) ;

/**
 * The Maskito options of a field that holds a date and an hour — `25/12/2026 14:30`.
 *
 * The first digit of each part is held by the mask. A part out of its range is
 * brought back as soon as it is complete : month ≤ 12, hour ≤ 23, and a day that
 * its month has.
 *
 * @module helpers/date/buildDateTimeMask
 *
 * @param {Object}  [options]
 * @param {boolean} [options.ampm=false]        - A 12-hour time. `AM` / `PM` is not part of the mask.
 * @param {string}  [options.mode='dd/mm/yyyy'] - The date mode (see `dateModes`).
 * @param {string}  [options.separator='/']     - The date separator.
 * @param {boolean} [options.useSeconds=false]  - The seconds too.
 *
 * @returns {{ mask : Array<string|RegExp> , postprocessors : Function[] }}
 *
 * @example
 * ```js
 * const ref = useMaskito( { options : buildDateTimeMask( { mode : 'yyyy/mm/dd' , separator : '-' } ) } ) ;
 * ```
 */
const buildDateTimeMask = ( { ampm = false , mode = DD_MM_YYYY , separator = '/' , useSeconds = false } = {} ) =>
{
    const mask     = [] ;
    const segments = [] ;

    mode.split( /[/.-]/ ).forEach( ( token , index , tokens ) =>
    {
        const type = token[ 0 ].toLowerCase() ;

        const { first , max , min } = DATE_SEGMENTS[ type ] ?? DATE_SEGMENTS.y ;

        mask.push( first , ...Array( token.length - 1 ).fill( /\d/ ) ) ;
        segments.push( { type , max , min } ) ;

        if ( index < tokens.length - 1 )
        {
            mask.push( separator ) ;
        }
    } ) ;

    mask.push( ' ' , ampm ? /[0-1]/ : /[0-2]/ , /\d/ ) ;
    segments.push( { type : 'H' , max : ampm ? 12 : 23 , min : ampm ? 1 : 0 } ) ;

    mask.push( ':' , /[0-5]/ , /\d/ ) ;
    segments.push( { type : 'M' , max : 59 , min : 0 } ) ;

    if ( useSeconds )
    {
        mask.push( ':' , /[0-5]/ , /\d/ ) ;
        segments.push( { type : 'S' , max : 59 , min : 0 } ) ;
    }

    const dayAt   = segments.findIndex( ( { type } ) => type === 'd' ) ;
    const monthAt = segments.findIndex( ( { type } ) => type === 'm' ) ;
    const yearAt  = segments.findIndex( ( { type } ) => type === 'y' ) ;

    const clamp = ( { value , selection } ) =>
    {
        const groups = ( value.match( /\d+/g ) ?? [] ).map( ( group , index ) =>
        {
            const segment = segments[ index ] ;

            if ( !segment || segment.max === null || group.length < 2 )
            {
                return group ;
            }

            return pad( Math.max( segment.min , Math.min( segment.max , parseInt( group , 10 ) ) ) ) ;
        } ) ;

        if ( dayAt >= 0 && monthAt >= 0 && groups[ dayAt ]?.length === 2 && groups[ monthAt ]?.length === 2 )
        {
            const typed = yearAt >= 0 ? groups[ yearAt ] : '' ;
            const year  = typed?.length === 4 ? parseInt( typed , 10 ) : undefined ;
            const last  = daysInMonth( parseInt( groups[ monthAt ] , 10 ) , year ) ;

            if ( parseInt( groups[ dayAt ] , 10 ) > last )
            {
                groups[ dayAt ] = pad( last ) ;
            }
        }

        let rank = 0 ;

        return { value : value.replace( /\d+/g , () => groups[ rank++ ] ) , selection } ;
    } ;

    return { mask , postprocessors : [ clamp ] } ;
} ;

export default buildDateTimeMask ;
