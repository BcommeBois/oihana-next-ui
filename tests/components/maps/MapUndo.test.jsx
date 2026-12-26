import '../../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import MapInstanceContext from '../../../src/components/maps/context' ;
import MapUndo            from '../../../src/components/maps/MapUndo' ;

import { runHook } from '../../support/hook' ;

const { document : page , navigator : browser } = globalThis ;

const define = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

const INSIDE  = { tagName : 'CANVAS' } ;
const OUTSIDE = { tagName : 'MAIN' } ;

const mount = ( { platform = 'MacIntel' , ...props } = {} ) =>
{
    const calls = [] ;
    const heard = new Map() ;

    define( 'document' ,
    {
        activeElement       : null ,
        addEventListener    : ( name , run , capture ) => { expect( capture ).toBe( true ) ; heard.set( name , run ) ; } ,
        removeEventListener : name => heard.delete( name ) ,
    } ) ;
    define( 'navigator' , { platform , userAgent : platform } ) ;

    const map  = { getContainer : () => ( { contains : node => node === INSIDE } ) } ;
    const view = runHook
    (
        () => MapUndo( { canRedo : true , canUndo : true , onRedo : () => calls.push( 'redo' ) , onUndo : () => calls.push( 'undo' ) , ...props } ) ,
        new Map( [ [ MapInstanceContext , map ] ] ) ,
    ) ;

    return {
        calls ,
        heard ,
        press ( key , options )
        {
            const event = { altKey : false , ctrlKey : false , defaultPrevented : false , key , metaKey : false , shiftKey : false , target : OUTSIDE , ...options , preventDefault () { this.defaultPrevented = true ; } } ;
            heard.get( 'keydown' )( event ) ;
            return event.defaultPrevented ;
        } ,
        titles : () => view.current.props.children.map( button => button.props.title ) ,
        touch  : target => heard.get( 'pointerdown' )( { target } ) ,
        view ,
    } ;
} ;

afterEach( () =>
{
    define( 'document' , page ) ;
    define( 'navigator' , browser ) ;
} ) ;

describe( 'MapUndo' , () =>
{
    test( 'hears its keys once the map was clicked, and until something else is' , () =>
    {
        const { calls , press , touch } = mount() ;

        expect( press( 'z' , { metaKey : true } ) ).toBe( false ) ;

        touch( INSIDE ) ;
        expect( press( 'z' , { metaKey : true } ) ).toBe( true ) ;
        expect( press( 'Z' , { metaKey : true , shiftKey : true } ) ).toBe( true ) ;
        expect( press( 'z' , { ctrlKey : true } ) ).toBe( false ) ;
        expect( calls ).toEqual( [ 'undo' , 'redo' ] ) ;

        touch( OUTSIDE ) ;
        expect( press( 'z' , { metaKey : true } ) ).toBe( false ) ;
    } ) ;

    test( 'has the keys of Windows and Linux too, written on the buttons' , () =>
    {
        const { calls , press , titles , touch } = mount( { platform : 'Win32' } ) ;

        touch( INSIDE ) ;
        press( 'z' , { ctrlKey : true } ) ;
        press( 'y' , { ctrlKey : true } ) ;
        press( 'Z' , { ctrlKey : true , shiftKey : true } ) ;

        expect( calls ).toEqual( [ 'undo' , 'redo' , 'redo' ] ) ;
        expect( titles() ).toEqual( [ 'Undo (Ctrl+Z)' , 'Redo (Ctrl+Y)' ] ) ;
    } ) ;

    test( 'leaves the key to the page in a field, held down, or with nothing to take back' , () =>
    {
        const { calls , heard , press , touch , view } = mount( { canUndo : false } ) ;

        touch( INSIDE ) ;
        expect( press( 'z' , { metaKey : true } ) ).toBe( false ) ;
        expect( press( 'z' , { metaKey : true , shiftKey : true , target : { tagName : 'INPUT' , type : 'text' } } ) ).toBe( false ) ;
        expect( press( 'z' , { metaKey : true , repeat : true , shiftKey : true } ) ).toBe( false ) ;
        expect( calls ).toEqual( [] ) ;

        view.unmount() ;
        expect( heard.size ).toBe( 0 ) ;
    } ) ;
} ) ;
