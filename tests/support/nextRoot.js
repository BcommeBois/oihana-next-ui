/**
 * A tree under the contexts of the Next router, drawn by React itself : the effects, the contexts and
 * their order are the real ones. It has no DOM : the tree must draw no element of its own.
 *
 * As in a built application, nothing above the tree is drawn again when the address changes : only
 * what reads the pathname or the query is. And as on a page built ahead of time, what reads the query
 * comes after the rest, which is already there and listens.
 */
import React from 'react' ;

import { flushSync } from 'react-dom' ;

import { createRoot } from 'react-dom/client' ;

import { PathnameContext , SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

const NAMES = [ 'IS_REACT_ACT_ENVIRONMENT' , 'document' , 'window' ] ;

const fakeNode = ownerDocument => Object.assign( new EventTarget() , { appendChild : node => node , nodeName : 'DIV' , nodeType : 1 , ownerDocument , removeChild : node => node , tagName : 'DIV' , textContent : '' } ) ;

const read = url => new URL( url , 'https://example.com' ) ;

/** A query that is not there yet : the one who reads it waits, under its own `Suspense`. */
const lateQuery = search =>
{
    let ready = false ;

    const arrival = Promise.resolve().then( () => { ready = true ; } ) ;

    const query = Object.assign( new URLSearchParams( search ) , { search } ) ;

    query[ Symbol.iterator ] = () =>
    {
        if ( !ready ) { throw arrival ; }
        return query.entries() ;
    } ;

    return query ;
} ;

const Router = ( { basePath , children , late , onReady , start } ) =>
{
    const [ url , setUrl ] = React.useState( () => read( start ) ) ;

    const { pathname , search } = url ;

    // As the router does : the address is changed once the page is drawn, before the effects.
    React.useInsertionEffect( () => { globalThis.window.location = { pathname : basePath + pathname , search } ; } ) ;

    // It listens once the tree it holds is there, and draws a return at once.
    const [ there , setThere ] = React.useState( !late ) ;

    React.useEffect( () => { onReady( setUrl ) ; setThere( true ) ; } , [ onReady ] ) ;

    const [ first ] = React.useState( () => lateQuery( search ) ) ;

    const query = React.useMemo( () => ( search === first.search ? first : new URLSearchParams( search ) ) , [ first , search ] ) ;

    return React.createElement( PathnameContext , { value : pathname } , React.createElement( SearchParamsContext , { value : query } , there ? children : null ) ) ;
} ;

/**
 * @param {React.ReactNode} tree
 * @param {string} start - The address the tab opens on, as the application writes it.
 * @param {Object} [options]
 * @param {string} [options.basePath=''] - What the browser has before it.
 * @param {boolean} [options.late=false] - The tree comes after the router, as in a layout a link leads to.
 * @returns {Promise<{ anchor : Function , close : Function , go : Function }>} `go( url , { pop , lost } )` changes the address, by a link, or by the page itself with `alone`, or by a return with `pop`, whose page never comes with `lost`, `anchor` follows a link inside the page, `close` puts the globals back.
 */
export const openNext = async ( tree , start , { basePath = '' , late = false } = {} ) =>
{
    const kept = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

    const page   = Object.assign( new EventTarget() , { activeElement : null , nodeName : '#document' , nodeType : 9 } ) ;
    const window = Object.assign( new EventTarget() , { HTMLIFrameElement : class {} , document : page , location : {} } ) ;

    page.defaultView = window ;

    globalThis.IS_REACT_ACT_ENVIRONMENT = true ;
    globalThis.document                 = page ;
    globalThis.window                   = window ;

    let turn ;
    let back = null ;

    const onReady = setUrl =>
    {
        turn = setUrl ;
        window.addEventListener( 'popstate' , () => { if ( back ) { flushSync( () => setUrl( read( back ) ) ) ; } } ) ;
    } ;

    const locate = url => { const { pathname , search } = read( url ) ; window.location = { pathname : basePath + pathname , search } ; } ;

    locate( start ) ;

    const root = createRoot( fakeNode( page ) ) ;

    await React.act( async () => root.render( React.createElement( Router , { basePath , late , onReady , start } , tree ) ) ) ;

    return {
        // The browser says it as a return, and the router draws nothing.
        anchor : () => React.act( async () => { window.dispatchEvent( new Event( 'popstate' ) ) ; } ) ,
        close : async () =>
        {
            await React.act( async () => root.unmount() ) ;

            for ( const [ name , descriptor ] of kept )
            {
                delete globalThis[ name ] ;
                if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
            }
        } ,
        go : ( url , { alone = false , lost = false , pop = false } = {} ) => React.act( async () =>
        {
            if ( !pop )
            {
                if ( !alone ) { window.dispatchEvent( new Event( 'click' ) ) ; }
                turn( read( url ) ) ;
                return ;
            }

            // On a return, the address has changed before anyone hears of it.
            locate( url ) ;
            back = lost ? null : url ;
            window.event = new Event( 'popstate' ) ;
            window.dispatchEvent( window.event ) ;
            window.event = undefined ;
            back = null ;
        } ) ,
    } ;
} ;
