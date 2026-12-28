import { afterEach , beforeEach , expect , test } from 'bun:test' ;

import { consumeInPlace , markLinkInPlace } from '../../../src/helpers/routes/inPlaceNavigation' ;

const before = globalThis.window ;

beforeEach( () => { globalThis.window = { location : { href : 'http://localhost/a?page=2' } } ; } ) ;

afterEach( () =>
{
    if ( before === undefined )
    {
        delete globalThis.window ;
    }
    else
    {
        globalThis.window = before ;
    }
} ) ;

const click = rest => ( { button : 0 , currentTarget : { href : 'http://localhost/a?status=open' } , ...rest } ) ;

test( 'a plain click marks the address of the link, for one move' , () =>
{
    markLinkInPlace( click() ) ;

    expect( consumeInPlace( '/a' , 'status=open' ) ).toBe( true ) ;
    expect( consumeInPlace( '/a' , 'status=open' ) ).toBe( false ) ;
} ) ;

test( 'a click that opens another tab marks nothing' , () =>
{
    markLinkInPlace( click( { metaKey : true } ) ) ;

    expect( consumeInPlace( '/a' , 'status=open' ) ).toBe( false ) ;
} ) ;
