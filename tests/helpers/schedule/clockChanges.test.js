import { describe , expect , test } from 'bun:test' ;

const SCRIPT = new URL( '../../support/walkDays.js' , import.meta.url ).pathname ;

/** In a process of its own : a process reads its time zone once. */
const walk = TZ => JSON.parse( Bun.spawnSync( { cmd : [ process.execPath , SCRIPT ] , env : { ...process.env , TZ } } ).stdout.toString() ) ;

describe( 'every day of a year, where the clocks change' , () =>
{
    // At midnight in the first three : one day of the year starts at 01:00.
    test.each( [ 'Africa/Cairo' , 'America/Santiago' , 'Asia/Beirut' , 'Europe/Paris' , 'America/New_York' ] )( '%s' , TZ =>
    {
        expect( walk( TZ ) ).toEqual( { count : 0 , first : [] } ) ;
    } ) ;
} ) ;
