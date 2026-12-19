import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import createPanelEntry from '../../../src/helpers/routes/createPanelEntry' ;

/**
 * A browser window reduced to what the module reads : the address, a history
 * that keeps its entries, and the events it sends.
 */
const makeWindow = ( start = 'https://example.org/books?sort=title#top' ) =>
{
    const entries = [ { state : { router : 'kept' } , url : start } ] ;

    let at = 0 ;

    const events = [] ;

    const location = {} ;

    const sync = () =>
    {
        const url = new URL( entries[ at ].url ) ;

        Object.assign( location , { hash : url.hash , href : url.href , origin : url.origin , pathname : url.pathname , search : url.search } ) ;
    } ;

    const resolve = href => new URL( href , entries[ at ].url ).href ;

    const history =
    {
        back : () =>
        {
            at = Math.max( 0 , at - 1 ) ;
            sync() ;
        } ,
        pushState : ( state , _title , href ) =>
        {
            entries.splice( at + 1 , entries.length , { state , url : resolve( href ) } ) ;
            at += 1 ;
            sync() ;
        } ,
        replaceState : ( state , _title , href ) =>
        {
            entries[ at ] = { state , url : resolve( href ) } ;
            sync() ;
        } ,
        get length ()
        {
            return entries.length ;
        } ,
        get state ()
        {
            return entries[ at ].state ;
        } ,
    } ;

    sync() ;

    return {
        dispatchEvent : event => events.push( event ) ,
        events ,
        history ,
        location ,
    } ;
} ;

let saved ;

beforeEach( () =>
{
    saved = globalThis.window ;
    globalThis.window = makeWindow() ;
} ) ;

afterEach( () =>
{
    if ( saved === undefined )
    {
        delete globalThis.window ;
    }
    else
    {
        globalThis.window = saved ;
    }
} ) ;

describe( 'createPanelEntry' , () =>
{
    test( 'open pushes an entry, marked, the router’s state kept, the query and hash kept' , () =>
    {
        const panel = createPanelEntry( 'book' ) ;

        panel.open( '42' ) ;

        expect( window.history.length ).toBe( 2 ) ;
        expect( window.location.search ).toBe( '?sort=title&book=42' ) ;
        expect( window.location.hash ).toBe( '#top' ) ;
        expect( window.history.state ).toEqual( { router : 'kept' , 'panelEntry:book' : true } ) ;
        expect( window.events.at( -1 ).detail ).toEqual( { name : 'book' } ) ;
    } ) ;

    test( 'close goes back over the entry it pushed' , () =>
    {
        const panel = createPanelEntry( 'book' ) ;

        let cleared = 0 ;

        panel.open( '42' ) ;
        panel.close( () => { cleared += 1 ; } ) ;

        expect( window.location.search ).toBe( '?sort=title' ) ;
        expect( cleared ).toBe( 0 ) ;
    } ) ;

    test( 'opened from a link, close clears the parameter in place' , () =>
    {
        window.history.replaceState( null , '' , '/books?book=42' ) ;

        const panel = createPanelEntry( 'book' ) ;

        let cleared = null ;

        panel.close( value => { cleared = value ; } ) ;

        expect( cleared ).toBe( '' ) ;
        expect( window.history.length ).toBe( 1 ) ;
    } ) ;

    test( 'follow replaces the entry and keeps its mark : one Back still closes' , () =>
    {
        const panel = createPanelEntry( 'book' , { mark : 'bookPanel' } ) ;

        panel.open( '42' ) ;
        panel.follow( '43' ) ;
        panel.follow( '44' ) ;

        expect( window.history.length ).toBe( 2 ) ;
        expect( window.location.search ).toBe( '?sort=title&book=44' ) ;
        expect( window.history.state.bookPanel ).toBe( true ) ;

        panel.close( () => {} ) ;

        expect( window.location.search ).toBe( '?sort=title' ) ;
    } ) ;

    test( 'leave takes the parameter off the entry left behind, and leaves a bare address alone' , () =>
    {
        const panel = createPanelEntry( 'book' ) ;

        panel.leave() ;

        expect( window.location.href ).toBe( 'https://example.org/books?sort=title#top' ) ;

        panel.open( '42' ) ;
        panel.leave() ;

        expect( window.location.search ).toBe( '?sort=title' ) ;
        expect( window.history.length ).toBe( 2 ) ;
    } ) ;

    test( 'link and address' , () =>
    {
        const panel = createPanelEntry( 'book' ) ;

        expect( panel.link( '42' ) ).toBe( 'https://example.org/books?sort=title&book=42#top' ) ;
        expect( panel.link( '' ) ).toBe( '' ) ;
        expect( panel.address() ).toBe( '/books?sort=title#top' ) ;
    } ) ;

    test( 'nothing opens without a value' , () =>
    {
        const panel = createPanelEntry( 'book' ) ;

        panel.open( '' ) ;
        panel.follow( null ) ;

        expect( window.history.length ).toBe( 1 ) ;
    } ) ;
} ) ;

describe( 'createPanelEntry on the server' , () =>
{
    test( 'does nothing and gives no address' , () =>
    {
        delete globalThis.window ;

        const panel = createPanelEntry( 'book' ) ;

        expect( () => panel.open( '42' ) ).not.toThrow() ;
        expect( () => panel.close( () => {} ) ).not.toThrow() ;
        expect( panel.link( '42' ) ).toBe( '' ) ;
        expect( panel.address( '42' ) ).toBe( '' ) ;
    } ) ;
} ) ;
