import '../support/react' ;

import { afterAll , beforeAll , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import useContextMenu from '../../src/hooks/useContextMenu' ;

const hadElement = 'Element' in globalThis ;

beforeAll( () =>
{
    if ( !hadElement )
    {
        globalThis.Element = class Element {} ;
    }
} ) ;

afterAll( () =>
{
    if ( !hadElement )
    {
        delete globalThis.Element ;
    }
} ) ;

/**
 * Renders the hook and hands its return to `onRead`.
 */
const Probe = ( { onRead , options } ) =>
{
    onRead( useContextMenu( options ) ) ;
    return null ;
} ;

/**
 * The hook's return, read once from a server render : enough to drive its
 * callbacks, which close over nothing of the render.
 */
const readMenu = options =>
{
    let menu ;

    renderToStaticMarkup( <Probe onRead={ value => { menu = value ; } } options={ options } /> ) ;

    return menu ;
} ;

/**
 * A box with one tile inside : `closest( skip )` finds the tile when the event lands on it.
 */
const makeGround = () =>
{
    const listeners = new Map() ;

    const tile = { inTile : true } ;

    const node =
    {
        addEventListener    : ( type , listen ) => listeners.set( type , listen ) ,
        contains            : target => target === tile ,
        removeEventListener : type => listeners.delete( type ) ,
    } ;

    const fire = onTile =>
    {
        let prevented = 0 ;

        listeners.get( 'contextmenu' )?.(
        {
            clientX         : 10 ,
            clientY         : 20 ,
            currentTarget   : node ,
            preventDefault  : () => { prevented += 1 ; } ,
            stopPropagation : () => {} ,
            target          : { closest : selector => ( onTile && selector === 'button' ? tile : null ) } ,
        } ) ;

        return prevented ;
    } ;

    return { fire , listeners , node } ;
} ;

describe( 'useContextMenu groundRef' , () =>
{
    test( 'the same ref for the same skip' , () =>
    {
        const menu = readMenu() ;

        expect( menu.groundRef( { skip : 'button' } ) ).toBe( menu.groundRef( { skip : 'button' , payload : 'other' } ) ) ;
        expect( menu.groundRef( { skip : 'a' } ) ).not.toBe( menu.groundRef( { skip : 'button' } ) ) ;
    } ) ;

    test( 'the ground opens, what matches skip is left alone' , () =>
    {
        const menu   = readMenu() ;
        const ground = makeGround() ;

        menu.groundRef( { skip : 'button' } )( ground.node ) ;

        expect( ground.fire( false ) ).toBe( 1 ) ;
        expect( ground.fire( true ) ).toBe( 0 ) ;
    } ) ;

    test( 'nothing opens while disabled' , () =>
    {
        const menu   = readMenu( { disabled : true } ) ;
        const ground = makeGround() ;

        menu.groundRef()( ground.node ) ;

        expect( ground.fire( false ) ).toBe( 0 ) ;
    } ) ;

    test( 'the listener goes with the box' , () =>
    {
        const menu   = readMenu() ;
        const ground = makeGround() ;

        const cleanup = menu.groundRef()( ground.node ) ;

        expect( ground.listeners.has( 'contextmenu' ) ).toBe( true ) ;

        cleanup() ;

        expect( ground.listeners.has( 'contextmenu' ) ).toBe( false ) ;
    } ) ;
} ) ;
