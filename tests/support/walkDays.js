/**
 * Every day of 2026 in the time zone of this process, read by the helpers of the schedule.
 * Writes the days that are wrong. Run by `tests/helpers/schedule/clockChanges.test.js`.
 */
import addDays           from '../../src/helpers/date/addDays' ;
import { expandToDays }  from '../../src/helpers/schedule/expandToDays' ;
import { getViewWindow } from '../../src/helpers/schedule/getViewWindow' ;
import { layoutBars }    from '../../src/helpers/schedule/layoutBars' ;

const wrong = [] ;

const check = ( label , day , found , expected ) =>
{
    if ( JSON.stringify( found ) !== JSON.stringify( expected ) )
    {
        wrong.push( `${ label } ${ day.toDateString() } : ${ JSON.stringify( found ) } , not ${ JSON.stringify( expected ) }` ) ;
    }
} ;

/** The start of a day, as the browser knows it. */
const startOf = ( from , count = 0 ) => new Date( from.getFullYear() , from.getMonth() , from.getDate() + count ).getTime() ;

for ( let rank = 0 ; rank < 365 ; rank++ )
{
    const date = new Date( 2026 , 0 , 1 + rank , 10 ) ;

    check( 'addDays' , date , addDays( date , 3 ).valueOf() , startOf( date , 3 ) ) ;

    for ( const [ view , count ] of [ [ 'day' , 1 ] , [ 'week' , 7 ] , [ 'month' , 42 ] , [ 'agenda' , 7 ] , [ 'timeline' , 1 ] ] )
    {
        const window = getViewWindow( view , date , { lang : 'fr' } ) ;
        const first  = new Date( window.start ) ;

        check( `${ view } start` , date , window.start , startOf( first ) ) ;
        check( `${ view } end` , date , window.end , startOf( first , count ) ) ;

        const days   = Array.from( { length : count } , ( _ , index ) => startOf( first , index ) ) ;
        const events = Array.from( { length : count } , ( _ , index ) =>
        {
            const start = new Date( first.getFullYear() , first.getMonth() , first.getDate() + index , 9 ).getTime() ;
            return { id : String( index ) , start , end : start + 3600000 } ;
        } ) ;

        check( `${ view } events` , date , expandToDays( events , window ).map( ( { day } ) => day ) , days ) ;

        if ( view === 'week' || view === 'month' )
        {
            const rows = layoutBars( events , window , { columns : 7 } ) ;

            check( `${ view } columns` , date , rows.flatMap( ( { bars } ) => bars.map( ( { column , span } ) => `${ column }+${ span }` ) ) , days.map( ( _ , index ) => `${ index % 7 }+1` ) ) ;
        }
    }
}

console.log( JSON.stringify( { count : wrong.length , first : wrong.slice( 0 , 5 ) } ) ) ;
