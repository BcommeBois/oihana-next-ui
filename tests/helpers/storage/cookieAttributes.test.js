import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import removeCookie from '../../../src/helpers/storage/removeCookie' ;
import setCookie    from '../../../src/helpers/storage/setCookie' ;

const KEYS = [ 'document' , 'location' ] ;

let cookies ;
let saved ;

beforeEach( () =>
{
    cookies = [] ;
    saved   = KEYS.map( key => Object.getOwnPropertyDescriptor( globalThis , key ) ) ;

    define( 'document' , { set cookie( value ) { cookies.push( value ) ; } } ) ;
} ) ;

afterEach( () => KEYS.forEach( ( key , i ) =>
{
    delete globalThis[ key ] ;

    if ( saved[ i ] ) { Object.defineProperty( globalThis , key , saved[ i ] ) ; }
} ) ) ;

const define = ( key , value ) => Object.defineProperty( globalThis , key , { configurable : true , value , writable : true } ) ;

const write = () =>
{
    setCookie( 'theme' , 'dark & calm' , { maxAge : 60 } ) ;
    removeCookie( 'theme' ) ;

    return cookies ;
} ;

describe( 'the attributes of a cookie' , () =>
{
    test( 'are `Secure` on an https page, written or removed' , () =>
    {
        define( 'location' , { protocol : 'https:' } ) ;

        expect( write() ).toEqual(
        [
            'theme=dark%20%26%20calm;max-age=60;path=/;SameSite=Lax;Secure' ,
            'theme=;max-age=0;path=/;SameSite=Lax;Secure' ,
        ] ) ;
    } ) ;

    test( 'are not on an http page, nor without a location' , () =>
    {
        const plain = [ 'theme=dark%20%26%20calm;max-age=60;path=/;SameSite=Lax' , 'theme=;max-age=0;path=/;SameSite=Lax' ] ;

        define( 'location' , { protocol : 'http:' } ) ;

        expect( write() ).toEqual( plain ) ;

        cookies.length = 0 ;
        define( 'location' , undefined ) ;

        expect( write() ).toEqual( plain ) ;
    } ) ;
} ) ;
