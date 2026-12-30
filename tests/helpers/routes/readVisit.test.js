import { afterEach , expect , test } from 'bun:test' ;

const kept = [ 'performance' , 'window' ].map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

let copies = 0 ;

/** Loaded again, as a new document does. */
const open = async ( type , name = 'https://site.test/guide' ) =>
{
    const heard = {} ;

    const window = { addEventListener : ( event , run ) => { heard[ event ] = run ; } , location : { href : 'https://site.test/guide#usage' } } ;

    Object.defineProperty( globalThis , 'window'      , { configurable : true , value : window } ) ;
    Object.defineProperty( globalThis , 'performance' , { configurable : true , value : { getEntriesByType : () => [ { name , type } ] } } ) ;

    const { default : readVisit } = await import( `../../../src/helpers/routes/readVisit.js?copy=${ copies++ }` ) ;

    return { heard , readVisit , window } ;
} ;

afterEach( () => kept.forEach( ( [ name , before ] ) =>
{
    delete globalThis[ name ] ;
    if ( before ) { Object.defineProperty( globalThis , name , before ) ; }
} ) ) ;

test( 'the browser loads a page, or loads it again' , async () =>
{
    const kinds = [] ;

    for ( const type of [ 'navigate' , 'reload' , 'back_forward' ] )
    {
        kinds.push( ( await open( type ) ).readVisit() ) ;
    }

    expect( kinds ).toEqual( [ 'loaded' , 'reloaded' , 'reloaded' ] ) ;

    // Loaded elsewhere, then followed a link to here.
    expect( ( await open( 'reload' , 'https://site.test/' ) ).readVisit() ).toBe( 'new' ) ;
} ) ;

test( 'the reader uses a page, follows a link, and comes back' , async () =>
{
    const { heard , readVisit , window } = await open( 'navigate' ) ;

    const { href } = window.location ;

    heard.wheel() ;
    expect( readVisit() ).toBe( 'begun' ) ;

    // The page writes its own address.
    window.location.href = 'https://site.test/guide?view=list#size' ;
    expect( readVisit() ).toBe( 'begun' ) ;

    heard.click() ;
    window.location.href = 'https://site.test/other' ;
    expect( readVisit() ).toBe( 'new' ) ;

    window.location.href = href ;
    heard.popstate() ;
    expect( readVisit() ).toBe( 'returned' ) ;

    heard.pointerdown() ;
    expect( readVisit() ).toBe( 'begun' ) ;
} ) ;
