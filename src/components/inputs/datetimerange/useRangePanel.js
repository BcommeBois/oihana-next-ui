'use client' ;

import { useState } from 'react' ;

import ceilMinutes       from '../../../helpers/date/ceilMinutes' ;
import moveDateTimeRange , { DEFAULT_RANGE_DURATION } from '../../../helpers/date/moveDateTimeRange' ;

import { START } from './ends' ;

const MINUTE = 60_000 ;

/** The minutes an hour is proposed on, when the step of the field allows it. */
const ROUND = 15 ;

/** How far a day that is not blocked is looked for. */
const DAYS_AHEAD = 366 ;

const isBefore = ( date , other ) => date.getTime() < other.getTime() ;

/**
 * What the panel of an {@link module:components/inputs/InputDateTimeRangePicker} holds
 * until it is applied : the end being edited, and the range as it would become.
 *
 * Every pick is played again on the range as it stood when its tab was entered.
 * Passing through 14:00 on the way to 14:30 leaves no trace on the start.
 *
 * @module components/inputs/datetimerange/useRangePanel
 *
 * @param {Object}   options
 * @param {boolean}  [options.adjust=true]
 * @param {?number}  [options.duration=60]
 * @param {(date: Date) => boolean} [options.isBlocked] - A day the calendar does not offer.
 * @param {?Date}    [options.max]
 * @param {?Date}    [options.min]
 * @param {number}   [options.minuteStep=1]
 * @param {() => Date} [options.now]
 * @param {{ start : ?Date , end : ?Date }} options.value
 *
 * @returns {{
 *     close  : () => void ,
 *     draft  : { start : ?Date , end : ?Date } ,
 *     isOpen : boolean ,
 *     open   : (tab: 'start'|'end') => void ,
 *     opener : 'start'|'end'|null ,
 *     pick   : (change: (date: Date) => Date) => void ,
 *     show   : (tab: 'start'|'end') => void ,
 *     tab    : 'start'|'end'|null
 * }} `opener` is the tab it was opened on. `pick` receives the date of the current tab
 *    and returns the one to put in its place.
 */
const useRangePanel =
({
    adjust = true ,
    duration = DEFAULT_RANGE_DURATION ,
    isBlocked = () => false ,
    max ,
    min ,
    minuteStep = 1 ,
    now = () => new Date() ,
    value ,
}) =>
{
    // `from` is the range the picks are played on ; `null` follows the value.
    const [ panel , setPanel ] = useState( null ) ;

    const rules  = { adjust , duration , max , min } ;
    const length = ( duration || DEFAULT_RANGE_DURATION ) * MINUTE ;

    const proposeStart = () =>
    {
        const next = ceilMinutes( now() , ROUND % minuteStep === 0 ? ROUND : minuteStep ) ;
        const date = min && isBefore( next , min ) ? new Date( min ) : next ;

        for ( let days = 0 ; days < DAYS_AHEAD && isBlocked( date ) ; days++ )
        {
            date.setDate( date.getDate() + 1 ) ;
        }

        return date ;
    } ;

    /** The range with a date in the tab being entered : it is there to choose one. */
    const complete = ( { end , start } , tab , proposal ) =>
    {
        if ( !start && !end )
        {
            const range = moveDateTimeRange( { end , start } , { start : proposal } , rules ) ;
            return range[ tab ] ? range : complete( range , tab , proposal ) ;
        }

        if ( tab === START )
        {
            return { end , start : start ?? moveDateTimeRange( { end : null , start : null } , { start : new Date( end.getTime() - length ) } , rules ).start } ;
        }

        return { end : end ?? moveDateTimeRange( { end : null , start : null } , { end : new Date( start.getTime() + length ) } , rules ).end , start } ;
    } ;

    const draftOf = ( { from , picked , proposal , tab } ) =>
    {
        const range = complete( from ?? value , tab , proposal ) ;
        return picked ? moveDateTimeRange( range , { [ tab ] : picked } , rules ) : range ;
    } ;

    return {
        close  : () => setPanel( null ) ,
        draft  : panel ? draftOf( panel ) : value ,
        isOpen : panel !== null ,
        open   : tab => setPanel( { from : null , opener : tab , picked : null , proposal : proposeStart() , tab } ) ,
        opener : panel?.opener ?? null ,
        pick   : change => setPanel( current => ( { ...current , picked : change( draftOf( current )[ current.tab ] ) } ) ) ,
        show   : tab => setPanel( current => ( { ...current , from : draftOf( current ) , picked : null , tab } ) ) ,
        tab    : panel?.tab ?? null ,
    } ;
} ;

export default useRangePanel ;
