/**
 * A tree under the contexts of the Next router, drawn by React itself : the effects, the contexts and
 * their order are the real ones. It has no DOM : the tree must draw no element of its own.
 *
 * As in a built application, nothing above the tree is drawn again when the address changes : only
 * what reads the pathname or the query is.
 */
import React from 'react' ;

import { createRoot } from 'react-dom/client' ;

import { PathnameContext , SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

const NAMES = [ 'IS_REACT_ACT_ENVIRONMENT' , 'document' , 'window' ] ;

const fakeNode = ownerDocument => Object.assign( new EventTarget() , { appendChild : node => node , nodeName : 'DIV' , nodeType : 1 , ownerDocument , removeChild : node => node , tagName : 'DIV' , textContent : '' } ) ;

const read = url => new URL( url , 'https://example.com' ) ;

const Router = ( { children , onReady , start } ) =>
{
    const [ url , setUrl ] = React.useState( () => read( start ) ) ;

    const { pathname , search } = url ;

    // As the router does : the address is changed once the page is drawn, before the effects.
    React.useInsertionEffect( () => { globalThis.window.location = { pathname , search } ; } ) ;

    React.useEffect( () => onReady( setUrl ) , [ onReady ] ) ;

    const query = React.useMemo( () => new URLSearchParams( search ) , [ search ] ) ;

    return React.createElement( PathnameContext , { value : pathname } , React.createElement( SearchParamsContext , { value : query } , children ) ) ;
} ;

/**
 * @param {React.ReactNode} tree
 * @param {string} start - The address the tab opens on.
 * @returns {Promise<{ close : Function , go : Function }>} `go( url , { pop } )` changes the address, `close` puts the globals back.
 */
export const openNext = async ( tree , start ) =>
{
    const kept = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

    const page   = Object.assign( new EventTarget() , { activeElement : null , nodeName : '#document' , nodeType : 9 } ) ;
    const window = Object.assign( new EventTarget() , { HTMLIFrameElement : class {} , document : page , location : {} } ) ;

    page.defaultView = window ;

    globalThis.IS_REACT_ACT_ENVIRONMENT = true ;
    globalThis.document                 = page ;
    globalThis.window                   = window ;

    let turn ;

    const onReady = setUrl => { turn = setUrl ; } ;

    window.location = read( start ) ;

    const root = createRoot( fakeNode( page ) ) ;

    await React.act( async () => root.render( React.createElement( Router , { onReady , start } , tree ) ) ) ;

    return {
        close : async () =>
        {
            await React.act( async () => root.unmount() ) ;

            for ( const [ name , descriptor ] of kept )
            {
                delete globalThis[ name ] ;
                if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
            }
        } ,
        go : ( url , { pop = false } = {} ) => React.act( async () =>
        {
            if ( pop ) { window.dispatchEvent( new Event( 'popstate' ) ) ; }
            turn( read( url ) ) ;
        } ) ,
    } ;
} ;
