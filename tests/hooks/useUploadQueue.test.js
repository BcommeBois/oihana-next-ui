import { afterEach , describe , expect , test } from 'bun:test' ;

import useUploadQueue from '../../src/hooks/useUploadQueue' ;

import { runHook } from '../support/hook' ;
import { settle }  from '../support/media' ;

const running = [] ;

const run = options =>
{
    const hook = runHook( () => useUploadQueue( options ) ) ;
    running.push( hook ) ;
    return hook ;
} ;

afterEach( () => { for ( const hook of running.splice( 0 ) ) { hook.unmount() ; } } ) ;

const file = ( name , type = 'video/mp4' ) => new File( [ 'content' ] , name , { type } ) ;

const statuses = ( { current } ) => current.items.map( ( { status } ) => status ) ;

/** A `prepare` that waits to be told : each call is `{ file , fail , give , signal }`. */
const byHand = () =>
{
    const calls = [] ;

    const prepare = ( given , { signal } ) => new Promise( ( give , fail ) => { calls.push( { fail , file : given , give , signal } ) ; } ) ;

    return { calls , prepare } ;
} ;

const accepted = async () => ( { status : 201 } ) ;

describe( 'useUploadQueue' , () =>
{
    test( 'without prepare, a file is ready at once' , async () =>
    {
        const queue = run( { send : accepted } ) ;

        queue.current.add( [ file( 'a.mp4' ) ] ) ;

        expect( statuses( queue ) ).toEqual( [ 'ready' ] ) ;
        expect( queue.current.items[ 0 ].info ).toBeNull() ;

        queue.current.start() ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'done' ] ) ;
    } ) ;

    test( 'one file is prepared at a time, and its result goes with it' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const sent  = [] ;
        const queue = run( { prepare , send : async item => { sent.push( item ) ; return { status : 200 } ; } } ) ;

        queue.current.add( [ file( 'a.mp4' ) , file( 'b.mp4' ) ] ) ;
        await settle() ;

        expect( calls.map( call => call.file.name ) ).toEqual( [ 'a.mp4' ] ) ;
        expect( statuses( queue ) ).toEqual( [ 'preparing' , 'preparing' ] ) ;
        expect( queue.current.counts.preparing ).toBe( 2 ) ;
        expect( queue.current.busy ).toBe( false ) ;
        expect( queue.current.total.files ).toBe( 0 ) ;

        const info = { duration : 12 , poster : new File( [ 'x' ] , 'a.jpg' , { type : 'image/jpeg' } ) } ;

        calls[ 0 ].give( info ) ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'ready' , 'preparing' ] ) ;
        expect( queue.current.items[ 0 ].info ).toBe( info ) ;
        expect( queue.current.items[ 0 ].preview ).toStartWith( 'blob:' ) ;
        expect( calls[ 1 ].file.name ).toBe( 'b.mp4' ) ;

        calls[ 1 ].fail( new Error( 'no' ) ) ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'ready' , 'ready' ] ) ;
        expect( queue.current.items[ 1 ].info ).toBeNull() ;

        queue.current.start() ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'done' , 'done' ] ) ;
        expect( sent[ 0 ].info ).toBe( info ) ;
    } ) ;

    test( 'started while it is prepared, a file leaves as soon as it is read' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const queue = run( { prepare , send : accepted } ) ;

        queue.current.add( [ file( 'a.mp4' ) ] ) ;
        await settle() ;
        queue.current.start() ;

        expect( statuses( queue ) ).toEqual( [ 'preparing' ] ) ;
        expect( queue.current.busy ).toBe( true ) ;
        expect( queue.current.total.files ).toBe( 1 ) ;

        calls[ 0 ].give( {} ) ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'done' ] ) ;
        expect( queue.current.busy ).toBe( false ) ;
    } ) ;

    test( 'autoStart : a file added later waits for nobody to press' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const queue = run( { autoStart : true , prepare , send : accepted } ) ;

        queue.current.add( [ file( 'a.mp4' ) ] ) ;
        await settle() ;
        calls[ 0 ].give( {} ) ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'done' ] ) ;
    } ) ;

    test( 'a file cancelled stops being read, the next has its turn, and retry does not read it again' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const queue = run( { prepare , send : accepted } ) ;

        const [ first ] = queue.current.add( [ file( 'a.mp4' ) , file( 'b.mp4' ) ] ) ;
        await settle() ;
        queue.current.cancel( first ) ;
        await settle() ;

        expect( calls[ 0 ].signal.aborted ).toBe( true ) ;
        expect( statuses( queue ) ).toEqual( [ 'cancelled' , 'preparing' ] ) ;
        expect( calls ).toHaveLength( 2 ) ;

        // A preparation that does not hear the signal answers all the same.
        calls[ 0 ].give( { duration : 1 } ) ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'cancelled' , 'preparing' ] ) ;

        queue.current.retry( first ) ;
        await settle() ;

        expect( statuses( queue ) ).toEqual( [ 'done' , 'preparing' ] ) ;
        expect( calls ).toHaveLength( 2 ) ;
    } ) ;

    test( 'a file removed, a queue emptied, a page left : the reading stops' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const queue = run( { prepare , send : accepted } ) ;

        const [ first ] = queue.current.add( [ file( 'a.mp4' ) , file( 'b.mp4' ) ] ) ;
        await settle() ;
        queue.current.remove( first ) ;
        await settle() ;

        expect( calls.map( ( { signal } ) => signal.aborted ) ).toEqual( [ true , false ] ) ;

        queue.current.reset() ;

        expect( calls[ 1 ].signal.aborted ).toBe( true ) ;
        expect( queue.current.items ).toEqual( [] ) ;

        queue.current.add( [ file( 'c.mp4' ) ] ) ;
        await settle() ;
        queue.unmount() ;

        expect( calls[ 2 ].signal.aborted ).toBe( true ) ;
    } ) ;

    test( 'a file already read by the drop zone is not read again' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const info  = { duration : 3 } ;
        const queue = run( { prepare , send : accepted } ) ;

        queue.current.add( [ { file : file( 'a.mp4' ) , info } ] ) ;
        await settle() ;

        expect( calls ).toHaveLength( 0 ) ;
        expect( statuses( queue ) ).toEqual( [ 'ready' ] ) ;
        expect( queue.current.items[ 0 ].info ).toBe( info ) ;
    } ) ;

    test( 'another file in the place of one that has not left' , async () =>
    {
        const sent  = [] ;
        const queue = run( { send : async item => { sent.push( item.file.name ) ; return { status : 201 } ; } } ) ;

        const [ first , second ] = queue.current.add( [ { file : file( 'a.png' , 'image/png' ) , path : 'Harbour/a.png' } , file( 'b.png' , 'image/png' ) ] ) ;

        expect( queue.current.replace( first , file( 'a.jpg' , 'image/jpeg' ) ) ).toBe( true ) ;
        expect( queue.current.replace( 'nobody' , file( 'c.jpg' ) ) ).toBe( false ) ;

        expect( queue.current.items.map( ( { id } ) => id ) ).toEqual( [ first , second ] ) ;
        expect( queue.current.items[ 0 ] ).toMatchObject( { name : 'a.jpg' , path : 'Harbour/a.png' , status : 'ready' , type : 'image/jpeg' } ) ;

        queue.current.start() ;
        await settle() ;

        expect( sent ).toEqual( [ 'a.jpg' , 'b.png' ] ) ;
        expect( queue.current.replace( first , file( 'd.jpg' ) ) ).toBe( false ) ;
    } ) ;

    test( 'a file replaced is read again, the reading of the other one given up' , async () =>
    {
        const { calls , prepare } = byHand() ;

        const queue = run( { prepare , send : accepted } ) ;

        const [ first ] = queue.current.add( [ file( 'a.png' ) ] ) ;
        await settle() ;

        queue.current.start() ;
        queue.current.replace( first , file( 'a.jpg' ) ) ;
        await settle() ;

        expect( calls.map( ( { signal } ) => signal.aborted ) ).toEqual( [ true , false ] ) ;

        calls[ 0 ].give( { width : 1 } ) ;
        calls[ 1 ].give( { width : 2 } ) ;
        await settle() ;

        // It was asked to leave before it was replaced.
        expect( queue.current.items[ 0 ] ).toMatchObject( { info : { width : 2 } , name : 'a.jpg' , status : 'done' } ) ;
    } ) ;
} ) ;
