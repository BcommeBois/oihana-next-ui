import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import useFilePaste from '../../src/hooks/useFilePaste' ;

import { file }    from '../support/folders' ;
import { runHook } from '../support/hook' ;

const real = globalThis.document ;

let listener ;
let focused ;

const node = ( props = {} ) => ( { closest : () => null , ...props } ) ;

beforeEach( () =>
{
    listener = null ;
    focused  = node( { tagName : 'BODY' } ) ;

    globalThis.document =
    {
        addEventListener    : ( _ , run ) => { listener = run ; } ,
        get activeElement() { return focused ; } ,
        querySelectorAll    : () => [] ,
        removeEventListener : () => { listener = null ; } ,
    } ;
} ) ;

afterEach( () =>
{
    globalThis.document = real ;
} ) ;

const paste = ( { files = [] , types = [ 'Files' ] , ...rest } = {} ) =>
{
    const event = { clipboardData : { files , items : [] , types } , defaultPrevented : false , preventDefault : () => { event.defaultPrevented = true ; } , target : focused , ...rest } ;
    listener( event ) ;
    return event.defaultPrevented ;
} ;

const mount = options =>
{
    const taken = [] ;
    const hook  = runHook( () => useFilePaste( { onPaste : files => taken.push( ...files.map( ( { name } ) => name ) ) , ...options } ) ) ;

    hook.current.current = { compareDocumentPosition : () => 4 , contains : other => other === hook.current.current } ;

    return { hook , taken } ;
} ;

describe( 'useFilePaste' , () =>
{
    test( 'takes a file, and leaves a paste without one' , () =>
    {
        const { hook , taken } = mount() ;

        expect( paste( { files : [ file( 'a.txt' ) ] } ) ).toBe( true ) ;
        expect( paste( { types : [ 'text/plain' ] } ) ).toBe( false ) ;
        expect( taken ).toEqual( [ 'a.txt' ] ) ;

        hook.unmount() ;
        expect( listener ).toBeNull() ;
    } ) ;

    test( 'in a field, a text goes to the field ; an image alone is taken' , () =>
    {
        const { hook , taken } = mount() ;
        focused = node( { tagName : 'TEXTAREA' } ) ;

        expect( paste( { files : [ file( 'a.txt' ) ] , types : [ 'text/plain' , 'Files' ] } ) ).toBe( false ) ;
        expect( paste( { files : [ file( 'b.txt' ) ] } ) ).toBe( true ) ;
        expect( taken ).toEqual( [ 'b.txt' ] ) ;
        hook.unmount() ;
    } ) ;

    test( 'an editable text keeps its paste, and so does who already took it' , () =>
    {
        const { hook , taken } = mount() ;

        paste( { defaultPrevented : true , files : [ file( 'a.txt' ) ] } ) ;
        focused = node( { isContentEditable : true , tagName : 'DIV' } ) ;
        paste( { files : [ file( 'a.txt' ) ] } ) ;

        expect( taken ).toEqual( [] ) ;
        hook.unmount() ;
    } ) ;

    test( 'accept, and disabled' , () =>
    {
        const { hook , taken } = mount( { accept : 'image/*' } ) ;
        expect( paste( { files : [ file( 'a.txt' ) ] } ) ).toBe( false ) ;
        expect( taken ).toEqual( [] ) ;
        hook.unmount() ;

        mount( { disabled : true } ) ;
        expect( listener ).toBeNull() ;
    } ) ;
} ) ;
