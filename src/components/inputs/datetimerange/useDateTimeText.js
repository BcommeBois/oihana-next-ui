'use client' ;

import { useState } from 'react' ;

import formatDateTimeForMode from '../../../helpers/date/formatDateTimeForMode' ;
import parseDateTimeForMode  from '../../../helpers/date/parseDateTimeForMode' ;
import splitDateTime         from '../../../helpers/date/splitDateTime' ;

import { AM , PM } from '../../../helpers/time/meridies' ;

const stampOf = date => date?.getTime() ?? null ;

/**
 * The text of a date and hour field, and the moment it becomes a date.
 *
 * What is typed stays a text until `commit` : the date is given once, not at each
 * key. A text that is not a date is kept as typed, and `incomplete` says so. The
 * text is written again when the value changes from the outside.
 *
 * @module components/inputs/datetimerange/useDateTimeText
 *
 * @param {Object}  options
 * @param {boolean} [options.ampm=false]
 * @param {string}  options.mode
 * @param {(date: ?Date) => void} options.onCommit - Called when the date is another one.
 * @param {string}  options.separator
 * @param {boolean} [options.useSeconds=false]
 * @param {?Date}   options.value
 *
 * @returns {{
 *     clear          : () => void ,
 *     commit         : () => void ,
 *     field          : string ,
 *     incomplete     : boolean ,
 *     meridiem       : string ,
 *     setField       : (field: string) => void ,
 *     toggleMeridiem : () => void
 * }}
 */
const useDateTimeText = ( { ampm = false , mode , onCommit , separator , useSeconds = false , value } ) =>
{
    const format = { ampm , mode , separator , useSeconds } ;

    const keyOf = stamp => [ stamp , ampm , mode , separator , useSeconds ].join( '|' ) ;

    const written = () =>
    {
        const { field , meridiem = AM } = splitDateTime( formatDateTimeForMode( value , format ) ) ;
        return { field , incomplete : false , key : keyOf( stampOf( value ) ) , meridiem } ;
    } ;

    const [ state , setState ] = useState( written ) ;

    // The value is another one than the text was last read as : the text follows it.
    // A `null` that answers a text half typed is the same one, so the text stays.
    if ( state.key !== keyOf( stampOf( value ) ) )
    {
        setState( written() ) ;
    }

    const { field , incomplete , meridiem } = state ;

    const read = next =>
    {
        const before = written() ;

        // The text says what is already there. The value may hold seconds it does not show.
        if ( next.field === before.field && ( !ampm || next.meridiem === before.meridiem ) )
        {
            setState( before ) ;
            return ;
        }

        const date = parseDateTimeForMode( ampm ? `${ next.field } ${ next.meridiem }` : next.field , format ) ;

        if ( stampOf( date ) !== stampOf( value ) )
        {
            onCommit( date ) ;
        }

        setState( { ...next , incomplete : !date && next.field.trim() !== '' , key : keyOf( stampOf( date ) ) } ) ;
    } ;

    return {
        clear    : () => read( { field : '' , meridiem : AM } ) ,
        commit   : () => read( { field , meridiem } ) ,
        field ,
        incomplete ,
        meridiem ,
        setField : next => setState( { ...state , field : next , incomplete : false } ) ,

        toggleMeridiem : () =>
        {
            const next = { field , meridiem : meridiem === AM ? PM : AM } ;

            // Half typed, the hour waits for the rest : the other half may follow.
            if ( parseDateTimeForMode( `${ field } ${ next.meridiem }` , format ) )
            {
                read( next ) ;
            }
            else
            {
                setState( { ...state , ...next } ) ;
            }
        } ,
    } ;
} ;

export default useDateTimeText ;
