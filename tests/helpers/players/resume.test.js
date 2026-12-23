import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import createPositionKeeper from '../../../src/helpers/players/createPositionKeeper' ;
import readPosition         from '../../../src/helpers/players/readPosition' ;
import resumeTime           from '../../../src/helpers/players/resumeTime' ;
import writePosition        from '../../../src/helpers/players/writePosition' ;

import readPositions , { PLAYER_POSITIONS_KEY } from '../../../src/helpers/players/readPositions' ;

describe( 'resumeTime' , () =>
{
    test.each(
    [
        [ 9.9    , 100  , null ] ,
        [ 10     , 100  , 10 ] ,
        [ 54.7   , 100  , 54 ] ,
        [ 90     , 100  , null ] ,
        [ 100    , 100  , null ] ,
        [ 12     , 20   , null ] ,
        [ 12     , null , null ] ,
    ] )( '%p of %p : %p' , ( time , duration , expected ) =>
    {
        expect( resumeTime( time , duration ) ).toBe( expected ) ;
    } ) ;
} ) ;

describe( 'the positions kept on the device' , () =>
{
    const before = { StorageEvent : globalThis.StorageEvent , localStorage : globalThis.localStorage , window : globalThis.window } ;

    const stored = new Map() ;

    beforeEach( () =>
    {
        stored.clear() ;

        globalThis.StorageEvent = class { constructor( type ) { this.type = type ; } } ;
        globalThis.window       = { dispatchEvent : () => true } ;
        globalThis.localStorage =
        {
            getItem : key => stored.get( key ) ?? null ,
            setItem : ( key , value ) => stored.set( key , value ) ,
        } ;
    } ) ;

    afterEach( () =>
    {
        for ( const [ name , value ] of Object.entries( before ) )
        {
            if ( value === undefined )
            {
                delete globalThis[ name ] ;
            }
            else
            {
                globalThis[ name ] = value ;
            }
        }
    } ) ;

    test( 'one per file, the last one first, and forgotten when asked' , () =>
    {
        writePosition( 'a' , 20 ) ;
        writePosition( 'b' , 30 ) ;
        writePosition( 'a' , 40 ) ;

        expect( readPositions() ).toEqual( [ { key : 'a' , time : 40 } , { key : 'b' , time : 30 } ] ) ;

        writePosition( 'a' , null ) ;

        expect( readPosition( 'a' ) ).toBeNull() ;
        expect( readPosition( 'b' ) ).toBe( 30 ) ;
    } ) ;

    test( 'fifty files at most' , () =>
    {
        for ( let index = 0 ; index < 60 ; index++ )
        {
            writePosition( `file-${ index }` , 20 ) ;
        }

        expect( readPositions() ).toHaveLength( 50 ) ;
        expect( readPosition( 'file-59' ) ).toBe( 20 ) ;
        expect( readPosition( 'file-9' ) ).toBeNull() ;
    } ) ;

    test( 'something else under the key is ignored' , () =>
    {
        stored.set( PLAYER_POSITIONS_KEY , '{"a":12}' ) ;
        expect( readPositions() ).toEqual( [] ) ;

        stored.set( PLAYER_POSITIONS_KEY , '[{"key":"a","time":"12"},{"key":"b","time":15}]' ) ;
        expect( readPositions() ).toEqual( [ { key : 'b' , time : 15 } ] ) ;
    } ) ;

    test( 'a storage that refuses does not stop the player' , () =>
    {
        globalThis.localStorage.setItem = () => { throw new Error( 'QuotaExceededError' ) ; } ;

        expect( () => writePosition( 'a' , 20 ) ).not.toThrow() ;
    } ) ;
} ) ;

describe( 'createPositionKeeper' , () =>
{
    const at = ( currentTime , props = {} ) => ( { currentTime , duration : 100 , paused : false , ready : true , ...props } ) ;

    const keep = () =>
    {
        const written = [] ;

        return { ...createPositionKeeper( { write : ( ...values ) => written.push( values ) } ) , written } ;
    } ;

    test( 'opened and not played, nothing is written' , () =>
    {
        const { close , follow , written } = keep() ;

        follow( at( 0 , { paused : true , ready : false } ) , 'a' ) ;
        follow( at( 40 , { paused : true } ) , 'a' ) ;
        close() ;

        expect( written ).toEqual( [] ) ;
    } ) ;

    test( 'every five seconds, then at the pause' , () =>
    {
        const { follow , written } = keep() ;

        for ( const time of [ 20 , 22 , 24.9 , 25 , 27 , 30 , 31 ] )
        {
            follow( at( time ) , 'a' ) ;
        }

        follow( at( 31.4 , { paused : true } ) , 'a' ) ;

        expect( written ).toEqual( [ [ 'a' , 25 ] , [ 'a' , 30 ] , [ 'a' , 31 ] ] ) ;
    } ) ;

    test( 'moved while paused, then closed' , () =>
    {
        const { close , follow , written } = keep() ;

        follow( at( 20 ) , 'a' ) ;
        follow( at( 21 , { paused : true } ) , 'a' ) ;
        follow( at( 60 , { paused : true } ) , 'a' ) ;
        close() ;

        expect( written ).toEqual( [ [ 'a' , 21 ] , [ 'a' , 60 ] ] ) ;
    } ) ;

    test( 'closed while it plays : the last position' , () =>
    {
        const { close , follow , written } = keep() ;

        follow( at( 20 ) , 'a' ) ;
        follow( at( 23 ) , 'a' ) ;
        close() ;
        close() ;

        expect( written ).toEqual( [ [ 'a' , 23 ] ] ) ;
    } ) ;

    test( 'back to the beginning, or at the end : forgotten' , () =>
    {
        const { follow , written } = keep() ;

        follow( at( 40 ) , 'a' ) ;
        follow( at( 3 ) , 'a' ) ;
        follow( at( 100 , { paused : true } ) , 'a' ) ;

        expect( written ).toEqual( [ [ 'a' , null ] , [ 'a' , null ] ] ) ;
    } ) ;

    test( 'another file : the former keeps its own name and its own position' , () =>
    {
        const { close , follow , written } = keep() ;

        follow( at( 40 ) , 'a' ) ;
        follow( at( 42 ) , 'a' ) ;
        follow( at( 42 ) , 'b' ) ;
        follow( at( 0 , { duration : null , paused : true , ready : false } ) , 'b' ) ;
        follow( at( 0 ) , 'b' ) ;
        follow( at( 15 ) , 'b' ) ;
        close() ;

        expect( written ).toEqual( [ [ 'a' , 42 ] , [ 'b' , 15 ] ] ) ;
    } ) ;

    test( 'without a name, nothing' , () =>
    {
        const { close , follow , written } = keep() ;

        follow( at( 20 ) , undefined ) ;
        follow( at( 60 ) , null ) ;
        close() ;

        expect( written ).toEqual( [] ) ;
    } ) ;
} ) ;
