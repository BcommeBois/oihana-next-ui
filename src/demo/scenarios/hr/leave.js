import { DAY } from '@/demo/scenarios/shared' ;

import { isWorked } from '@/demo/scenarios/workedDays' ;

/**
 * The leave of a team : its people, its requests, and how a leave is counted.
 *
 * A day is its number since the epoch, as everywhere in the scenarios. Everything is
 * fictitious, and dated from today.
 *
 * @module demo/scenarios/hr/leave
 */

export const WAITING  = 'waiting' ;
export const ACCEPTED = 'accepted' ;
export const REFUSED  = 'refused' ;

/** Who asks, on the employee's side. */
export const ME = 'person-1' ;

export const TEAM =
[
    { id : ME         , name : 'Camille Martin' } ,
    { id : 'person-2' , name : 'Hugo Bernard' } ,
    { id : 'person-3' , name : 'Inès Caron' } ,
    { id : 'person-4' , name : 'Paul Girard' } ,
    { id : 'person-5' , name : 'Sofia Renaud' } ,
    { id : 'person-6' , name : 'Théo Vidal' } ,
] ;

/** The kinds of leave : a colour, and what is left of it when it is counted. */
export const TYPES =
{
    paid   : { color : 'primary'   , left : 18 } ,
    rest   : { color : 'info'      , left : 4 } ,
    family : { color : 'success' } ,
    unpaid : { color : 'secondary' } ,
} ;

/**
 * How many worked days a leave takes.
 *
 * @param {Object} leave
 * @param {number} leave.from
 * @param {number} leave.to - Its last day, included.
 * @param {boolean} [leave.lateStart] - It starts at noon.
 * @param {boolean} [leave.earlyEnd] - It ends at noon.
 * @returns {number} In halves.
 */
export const countDays = ( { earlyEnd = false , from , lateStart = false , to } ) =>
{
    let count = 0 ;

    for ( let day = from ; day <= to ; day++ )
    {
        count += isWorked( day ) ? 1 : 0 ;
    }

    return Math.max( 0 , count - ( lateStart && isWorked( from ) ? 0.5 : 0 ) - ( earlyEnd && isWorked( to ) ? 0.5 : 0 ) ) ;
} ;

export const overlaps = ( a , b ) => a.from <= b.to && b.from <= a.to ;

/** The first requests, written in weeks from the Monday of this week. */
export const firstRequests = today =>
{
    const monday = today - ( ( new Date( today * DAY ).getUTCDay() + 6 ) % 7 ) ;

    const leave = ( id , personId , type , status , week , first , last , more ) => (
    {
        from : monday + week * 7 + first ,
        id   : `leave-${ id }` ,
        personId ,
        status ,
        to   : monday + week * 7 + last ,
        type ,
        ...more ,
    } ) ;

    return [
        leave( 1 , ME         , 'paid'   , ACCEPTED , 4 , 0 , 4 ) ,
        leave( 2 , ME         , 'rest'   , WAITING  , 2 , 4 , 4 , { note : 'friday' } ) ,
        leave( 3 , 'person-2' , 'paid'   , ACCEPTED , 0 , 2 , 8 ) ,
        leave( 4 , 'person-3' , 'paid'   , WAITING  , 1 , 0 , 4 , { note : 'trip' } ) ,
        leave( 5 , 'person-4' , 'rest'   , ACCEPTED , 1 , 3 , 4 ) ,
        leave( 6 , 'person-5' , 'family' , WAITING  , 1 , 2 , 3 , { note : 'family' } ) ,
        leave( 7 , 'person-6' , 'unpaid' , ACCEPTED , 3 , 0 , 4 ) ,
        leave( 8 , ME         , 'paid'   , REFUSED  , 1 , 0 , 2 , { reason : 'crowded' } ) ,
    ] ;
} ;
