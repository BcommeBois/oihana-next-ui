import '../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import useSourceSize from '../../src/components/media/cropper/useSourceSize' ;

import { runHook } from '../support/hook' ;

const { createImageBitmap : before } = globalThis ;

afterEach( () =>
{
    globalThis.createImageBitmap = before ;
} ) ;

const settle = () => new Promise( done => setTimeout( done , 0 ) ) ;

const sourceOf = name => ( { file : new File( [ name ] , name ) , reason : null , url : `blob:${ name }` } ) ;

describe( 'useSourceSize' , () =>
{
    test( 'the size is the one of the pixels of the file' , async () =>
    {
        globalThis.createImageBitmap = async () => ( { close : () => {} , height : 600 , width : 1200 } ) ;

        const source = sourceOf( 'a.jpg' ) ;
        const hook   = runHook( () => useSourceSize( source ) ) ;

        expect( hook.current ).toEqual( {} ) ;
        await settle() ;
        expect( hook.current.size ).toEqual( { height : 600 , width : 1200 } ) ;
    } ) ;

    test( 'a file that cannot be read has failed' , async () =>
    {
        globalThis.createImageBitmap = async () =>
        {
            throw new DOMException( 'no' , 'InvalidStateError' ) ;
        } ;

        const source = sourceOf( 'b.jpg' ) ;
        const hook   = runHook( () => useSourceSize( source ) ) ;

        await settle() ;
        expect( hook.current.failed ).toBe( true ) ;
        expect( hook.current.size ).toBe( undefined ) ;
    } ) ;

    test( 'nothing is read without a file' , async () =>
    {
        const source = { file : null , reason : null , url : null } ;
        const hook   = runHook( () => useSourceSize( source ) ) ;

        await settle() ;
        expect( hook.current ).toEqual( {} ) ;
    } ) ;
} ) ;
