import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { runHook } from '../../support/hook' ;

import Toast              from '../../../src/contexts/toasts/Toast' ;
import ToastContext       from '../../../src/contexts/toasts/context' ;
import ToastProvider      from '../../../src/contexts/toasts/provider' ;
import usePausableTimeout from '../../../src/contexts/toasts/usePausableTimeout' ;
import useToast           from '../../../src/contexts/toasts/useToast' ;
import useUndo            from '../../../src/hooks/useUndo' ;

import isApplePlatform from '../../../src/helpers/keyboard/isApplePlatform' ;

const wait = delay => new Promise( done => { setTimeout( done , delay ) ; } ) ;

/** A provider that keeps what it is told, without a page. */
const fakeProvider = () =>
{
    const closed = [] ;
    const opened = [] ;

    const context =
    {
        closeToast : id => () => { closed.push( id ) ; } ,
        openToast  : ( id , message , level , options ) => { opened.push( { id , level , message , options } ) ; } ,
    } ;

    return { closed , contexts : new Map( [ [ ToastContext , context ] ] ) , opened } ;
} ;

describe( 'useToast' , () =>
{
    test( 'a message without an action goes as before, its delay kept for itself' , async () =>
    {
        const { closed , contexts , opened } = fakeProvider() ;
        const { toast } = runHook( () => useToast() , contexts ).current ;

        toast( 'Saved' , 'success' , { delay : 5 , showIcon : false } ) ;
        toast( 'Held' , 'info' , { delay : 0 } ) ;
        toast( 'Bare' , 'info' , null ) ;

        expect( opened[ 0 ] ).toMatchObject( { level : 'success' , message : 'Saved' } ) ;
        expect( opened[ 0 ].options ).toEqual( { showIcon : false } ) ;

        await wait( 30 ) ;
        expect( closed ).toEqual( [ opened[ 0 ].id ] ) ;
    } ) ;

    test( 'an action closes the message, then runs, once' , () =>
    {
        const { closed , contexts , opened } = fakeProvider() ;
        const { toast } = runHook( () => useToast() , contexts ).current ;

        let runs = 0 ;
        toast( 'Ready' , 'info' , { action : { label : 'Open' , onAction : () => { runs += closed.length ; } } } ) ;

        const { id , options : { action , delay } } = opened[ 0 ] ;

        expect( delay ).toBe( 8000 ) ;

        action.onAction() ;
        action.onAction() ;

        expect( closed ).toEqual( [ id ] ) ;
        expect( runs ).toBe( 1 ) ;
    } ) ;

    test( 'the delay of the hook holds for a message with an action' , () =>
    {
        const { contexts , opened } = fakeProvider() ;
        const { toast } = runHook( () => useToast( { delay : 6000 } ) , contexts ).current ;

        toast( 'A' , null , { action : { label : 'Open' } } ) ;
        toast( 'B' , null , { action : { label : 'Open' } , delay : 0 } ) ;

        expect( opened.map( ( { options } ) => options.delay ) ).toEqual( [ 6000 , 0 ] ) ;
    } ) ;
} ) ;

describe( 'Toast' , () =>
{
    const render = options => renderToStaticMarkup( <Toast onClose={ () => {} } toast={ { id : '1' , level : 'info' , message : 'Hello' , options } } /> ) ;

    test( 'shows the button beside the cross, and says the shortcut of an undo' , () =>
    {
        const html = render( { action : { label : 'Undo' , onAction : () => {} , undo : true } , delay : 0 } ) ;

        expect( html ).toContain( '>Undo</button>' ) ;
        expect( html ).toContain( 'aria-keyshortcuts="Control+Z"' ) ;
        expect( html ).toContain( 'aria-label="Close"' ) ;
    } ) ;

    test( 'has the cross alone without an action' , () =>
    {
        expect( render( {} ).match( /<button/g ) ).toHaveLength( 1 ) ;
    } ) ;
} ) ;

describe( 'usePausableTimeout' , () =>
{
    test( 'runs once the delay is over' , async () =>
    {
        let runs = 0 ;
        runHook( () => usePausableTimeout( () => { runs += 1 ; } , 10 ) ) ;

        await wait( 40 ) ;
        expect( runs ).toBe( 1 ) ;
    } ) ;

    test( 'never runs while paused, without a delay, or once gone' , async () =>
    {
        let runs = 0 ;
        const run = () => { runs += 1 ; } ;

        runHook( () => usePausableTimeout( run , 10 , true ) ) ;
        runHook( () => usePausableTimeout( run , 0 ) ) ;
        runHook( () => usePausableTimeout( run , 10 ) ).unmount() ;

        await wait( 40 ) ;
        expect( runs ).toBe( 0 ) ;
    } ) ;
} ) ;

describe( 'the undo of the provider' , () =>
{
    const { document } = globalThis ;

    const apple = isApplePlatform() ;

    let press ;

    beforeEach( () =>
    {
        const listeners = new Set() ;

        // Enough of a page for the shortcut ; the portal is never drawn.
        globalThis.document =
        {
            addEventListener    : ( _type , run ) => { listeners.add( run ) ; } ,
            body                : { appendChild : () => {} , querySelectorAll : () => [] } ,
            createElement       : () => ( { nodeType : 1 , remove : () => {} , setAttribute : () => {} , style : {} } ) ,
            removeEventListener : ( _type , run ) => { listeners.delete( run ) ; } ,
        } ;
        globalThis.MutationObserver = class { disconnect() {} observe() {} } ;

        press = event =>
        {
            let prevented = false ;
            for ( const run of [ ...listeners ] )
            {
                run( { altKey : false , ctrlKey : !apple , key : 'z' , metaKey : apple , preventDefault : () => { prevented = true ; } , shiftKey : false , ...event } ) ;
            }
            return prevented ;
        } ;
    } ) ;

    afterEach( () =>
    {
        globalThis.document = document ;
        delete globalThis.MutationObserver ;
    } ) ;

    test( 'takes the last one first, then the one before, and leaves the keys alone after' , () =>
    {
        const provider = runHook( () => ToastProvider( { children : null } ) ) ;
        const undone   = [] ;

        const context  = () => new Map( [ [ ToastContext , provider.current.props.value ] ] ) ;
        const undoable = runHook( () => useUndo() , context() ).current ;

        undoable( 'One' , () => undone.push( 1 ) ) ;
        undoable( 'Two' , () => undone.push( 2 ) ) ;

        expect( press( { target : { tagName : 'INPUT' , type : 'text' } } ) ).toBe( false ) ;
        expect( press( { repeat : true } ) ).toBe( false ) ;
        expect( press( { shiftKey : true } ) ).toBe( false ) ;
        expect( undone ).toEqual( [] ) ;

        expect( press() ).toBe( true ) ;
        expect( undone ).toEqual( [ 2 ] ) ;

        press() ;
        expect( undone ).toEqual( [ 2 , 1 ] ) ;
        expect( provider.current.props.value.toasts ).toEqual( [] ) ;
        expect( press() ).toBe( false ) ;
    } ) ;
} ) ;
