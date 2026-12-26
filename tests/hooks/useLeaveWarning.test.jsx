import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { runHook } from '../support/hook' ;

import FormModal       from '../../src/components/modals/FormModal' ;
import useLeaveWarning from '../../src/hooks/useLeaveWarning' ;

const { addEventListener , removeEventListener } = globalThis ;

let asking ;

beforeEach( () =>
{
    asking = new Set() ;

    globalThis.addEventListener    = ( type , run ) => { if ( type === 'beforeunload' ) { asking.add( run ) ; } } ;
    globalThis.removeEventListener = ( _type , run ) => { asking.delete( run ) ; } ;
} ) ;

afterEach( () =>
{
    Object.assign( globalThis , { addEventListener , removeEventListener } ) ;
} ) ;

describe( 'useLeaveWarning' , () =>
{
    test( 'asks while something would be lost, and stops with the component' , () =>
    {
        const hook = runHook( () => useLeaveWarning( true ) ) ;

        expect( asking.size ).toBe( 1 ) ;

        let prevented = 0 ;
        for ( const ask of asking ) { ask( { preventDefault : () => { prevented += 1 ; } } ) ; }
        expect( prevented ).toBe( 1 ) ;

        hook.unmount() ;
        expect( asking.size ).toBe( 0 ) ;
    } ) ;

    test( 'asks nothing when there is nothing to lose' , () =>
    {
        runHook( () => useLeaveWarning() ) ;
        expect( asking.size ).toBe( 0 ) ;
    } ) ;
} ) ;

describe( 'FormModal' , () =>
{
    const count = props =>
    {
        asking.clear() ;
        runHook( () => FormModal( { title : 'T' , ...props } ) ) ;
        return asking.size ;
    } ;

    test( 'the page asks while the form is dirty or saving' , () =>
    {
        expect( count( {} ) ).toBe( 0 ) ;
        expect( count( { dirty : true } ) ).toBe( 1 ) ;
        expect( count( { saving : true } ) ).toBe( 1 ) ;
    } ) ;

    test( 'and never when told not to' , () =>
    {
        expect( count( { dirty : true , leaveWarning : false , saving : true } ) ).toBe( 0 ) ;
    } ) ;
} ) ;
