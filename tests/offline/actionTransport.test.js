import { describe , expect , test } from 'bun:test' ;

import actionTransport from '../../src/offline/outbox/actionTransport' ;

import refuse , { isRefused } from '../../src/offline/outbox/refuse' ;

import { classifyError } from '../../src/offline/outbox/queue' ;

const ITEM = { id : 'item-1' , kind : 'quote' , payload : { body : { a : 1 } } } ;

const failure = async ( action , item = ITEM ) =>
{
    try
    {
        await actionTransport( { quote : action } )( item ) ;
    }
    catch ( error )
    {
        return error ;
    }

    return null ;
} ;

describe( 'actionTransport' , () =>
{
    test( 'calls the action of the kind with the id, the payload and the refs' , async () =>
    {
        const calls = [] ;

        const send = actionTransport( { quote : async ( ...args ) => { calls.push( args ) ; return { number : 42 } ; } } ) ;

        expect( await send( ITEM , { before : 7 } ) ).toEqual( { number : 42 } ) ;
        expect( calls ).toEqual( [ [ 'item-1' , ITEM.payload , { before : 7 } ] ] ) ;
    } ) ;

    test( 'a refusal returned by the action keeps its status and its reason' , async () =>
    {
        // As it crosses to the browser : plain data.
        const answer = JSON.parse( JSON.stringify( refuse( { code : 'already_shipped' , message : 'Already shipped.' , status : 422 } ) ) ) ;

        const error = await failure( async () => answer ) ;

        expect( error ).toMatchObject( { code : 'already_shipped' , message : 'Already shipped.' , retryAfter : null , status : 422 } ) ;
        expect( classifyError( error ) ).toBe( 'reject' ) ;
    } ) ;

    test( 'the delay asked by the server goes through' , async () =>
    {
        const error = await failure( async () => refuse( { retryAfter : 2000 , status : 429 } ) ) ;

        expect( error ).toMatchObject( { message : 'HTTP 429' , retryAfter : 2000 } ) ;
        expect( classifyError( error ) ).toBe( 'retry' ) ;
    } ) ;

    test( 'a network lost is told from an error of the server and from a mistake' , async () =>
    {
        const offline = message => failure( async () => { throw new TypeError( message ) ; } ) ;

        for ( const message of [ 'Failed to fetch' , 'Load failed' , 'NetworkError when attempting to fetch resource.' ] )
        {
            expect( classifyError( await offline( message ) ) ).toBe( 'network' ) ;
        }

        expect( classifyError( await offline( 'x is not a function' ) ) ).toBe( 'retry' ) ;
        expect( classifyError( await failure( async () => { throw Object.assign( new Error( 'Hidden' ) , { digest : '123' } ) ; } ) ) ).toBe( 'retry' ) ;
    } ) ;

    test( 'a kind with no action is refused, not tried for ever' , async () =>
    {
        for ( const kind of [ 'removed' , 'toString' ] )
        {
            const error = await failure( async () => null , { ...ITEM , kind } ) ;

            expect( error.code ).toBe( 'unknown_kind' ) ;
            expect( classifyError( error ) ).toBe( 'reject' ) ;
        }
    } ) ;

    test( 'an ordinary answer is not a refusal' , () =>
    {
        expect( [ null , undefined , 'text' , {} , { refused : true } , { refused : { reason : 'x' } } ].some( isRefused ) ).toBe( false ) ;
    } ) ;
} ) ;
