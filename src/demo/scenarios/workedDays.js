import { DAY } from '@/demo/scenarios/shared' ;

/**
 * The worked days of France. A day is its number since the epoch.
 *
 * @module demo/scenarios/workedDays
 */

/** The public holidays of France that keep their date, as `[ month , day ]`. */
const FIXED = [ [ 1 , 1 ] , [ 5 , 1 ] , [ 5 , 8 ] , [ 7 , 14 ] , [ 8 , 15 ] , [ 11 , 1 ] , [ 11 , 11 ] , [ 12 , 25 ] ] ;

/** Easter Monday, Ascension Day and Whit Monday, in days after Easter. */
const AFTER_EASTER = [ 1 , 39 , 50 ] ;

const dayOf = ( year , month , day ) => Date.UTC( year , month - 1 , day ) / DAY ;

/** Easter Sunday, by the Gregorian computation of Meeus. */
const easter = year =>
{
    const century = Math.floor( year / 100 ) ;
    const golden  = year % 19 ;
    const rest    = year % 100 ;

    const moon = ( 19 * golden + century - Math.floor( century / 4 ) - Math.floor( ( century - Math.floor( ( century + 8 ) / 25 ) + 1 ) / 3 ) + 15 ) % 30 ;
    const week = ( 32 + 2 * ( century % 4 ) + 2 * Math.floor( rest / 4 ) - moon - ( rest % 4 ) ) % 7 ;
    const late = Math.floor( ( golden + 11 * moon + 22 * week ) / 451 ) ;
    const sum  = moon + week - 7 * late + 114 ;

    return dayOf( year , Math.floor( sum / 31 ) , ( sum % 31 ) + 1 ) ;
} ;

const years = new Map() ;

export const isHoliday = day =>
{
    const year = new Date( day * DAY ).getUTCFullYear() ;

    if ( !years.has( year ) )
    {
        years.set( year , new Set( [ ...FIXED.map( ( [ month , date ] ) => dayOf( year , month , date ) ) , ...AFTER_EASTER.map( count => easter( year ) + count ) ] ) ) ;
    }

    return years.get( year ).has( day ) ;
} ;

/** Monday to Friday, public holidays apart. */
export const isWorked = day => ![ 0 , 6 ].includes( new Date( day * DAY ).getUTCDay() ) && !isHoliday( day ) ;

/** A day, `count` worked days further, or before when it is negative. */
export const workedDay = ( day , count ) =>
{
    const step = Math.sign( count ) ;

    let left = Math.abs( count ) ;
    let next = day ;

    while ( left > 0 )
    {
        next += step ;
        left -= isWorked( next ) ? 1 : 0 ;
    }

    return next ;
} ;

/** A day in the time of the reader, at midnight or at a given time. */
export const toDate = ( day , hours = 0 , minutes = 0 ) =>
{
    const date = new Date( day * DAY ) ;

    return new Date( date.getUTCFullYear() , date.getUTCMonth() , date.getUTCDate() , hours , minutes ) ;
} ;

/** The other way. */
export const toDay = date => Date.UTC( date.getFullYear() , date.getMonth() , date.getDate() ) / DAY ;
