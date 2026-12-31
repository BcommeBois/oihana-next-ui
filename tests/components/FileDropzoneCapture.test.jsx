import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import FileDropzone from '../../src/components/media/FileDropzone' ;

import { findElement , runHook } from '../support/hook' ;

const NAMES = [ 'addEventListener' , 'document' , 'innerHeight' , 'innerWidth' , 'isSecureContext' , 'navigator' , 'removeEventListener' , 'window' ] ;

const before = NAMES.map( name => Object.getOwnPropertyDescriptor( globalThis , name ) ) ;

const put = ( name , value ) => Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;

const nothing = () => {} ;

const settle = ( ms = 30 ) => new Promise( resolve => setTimeout( resolve , ms ) ) ;

const image = name => new File( [ 'x' ] , name , { type : 'image/jpeg' } ) ;

let answer ;

beforeEach( () =>
{
    const listening = { addEventListener : nothing , removeEventListener : nothing } ;

    put( 'addEventListener' , nothing ) ;
    put( 'removeEventListener' , nothing ) ;
    put( 'innerHeight' , 10 ) ;
    put( 'innerWidth' , 10 ) ;
    put( 'isSecureContext' , true ) ;
    put( 'window' , { ...listening , matchMedia : () => ( { ...listening , matches : true } ) } ) ;
    put( 'navigator' , { mediaDevices : { getDisplayMedia : () => new Promise( ( give , refuse ) =>
    {
        answer = { give : () => give( { getTracks : () => [ { stop : nothing } ] } ) , refuse } ;
    } ) } } ) ;
    put( 'document' ,
    {
        ...listening ,
        createElement : tag => tag === 'video'
            ? { play : async () => {} , requestVideoFrameCallback : next => setTimeout( next , 1 ) , videoHeight : 10 , videoWidth : 10 }
            : { getContext : () => ( { drawImage : nothing } ) , toBlob : ( done , type ) => done( new Blob( [ 'x' ] , { type } ) ) } ,
    } ) ;
} ) ;

afterEach( () => NAMES.forEach( ( name , index ) =>
{
    if ( before[ index ] )
    {
        Object.defineProperty( globalThis , name , before[ index ] ) ;
    }
    else
    {
        delete globalThis[ name ] ;
    }
} ) ) ;

/** A zone, and what a reader does with it. */
const makeZone = props =>
{
    const got  = [] ;
    const host = { onChange : items => got.push( items.map( ( { file } ) => file.name.replace( /[-.].*/ , '' ) ) ) , screenCapture : { always : true } , ...props } ;
    const hook = runHook( () => FileDropzone( host ) ) ;

    const button = () => findElement( hook.current , ( { props , type } ) => type === 'button' && 'aria-busy' in props && !props.onDrop ) ;
    // The dialog that is waiting, of the two there may be.
    const over   = new Set() ;
    const review = () =>
    {
        const found = findElement( hook.current , ( { props : { onDone } } ) => Boolean( onDone ) && !over.has( onDone ) )?.props ;

        return found && { ...found , onDone : result =>
        {
            over.add( found.onDone ) ;
            found.onDone( result ) ;
        } } ;
    } ;

    return {
        button ,
        choose : name => findElement( hook.current , ( { type } ) => type === 'input' ).props.onChange( { target : { files : [ image( name ) ] , value : '' } } ) ,
        crop   : () => findElement( hook.current , ( { props } ) => props.style === 'ghost' && props.tip !== undefined || props.label?.startsWith?.( 'Crop' ) )?.props.onClick() ,
        error  : () => findElement( hook.current , ( { props } ) => props.role === 'alert' ) ,
        got ,
        host ,
        keep   : async () =>
        {
            const { file , onDone } = review() ;
            onDone( { crop : {} , file , flip : false , height : 10 , rotation : 0 , width : 10 } ) ;
            await settle() ;
        } ,
        next   : async file =>
        {
            review().onDone( { crop : {} , file , flip : false , height : 10 , next : true , rotation : 0 , width : 10 } ) ;
            await settle() ;
        } ,
        press  : currentTarget => button().props.onClick( { currentTarget } ) ,
        review ,
    } ;
} ;

/** The browser answers yes, and the picture is taken. */
const accept = async pressed =>
{
    answer.give() ;
    await pressed ;
    await settle() ;
} ;

describe( 'FileDropzone screenCapture' , () =>
{
    test( 'no button unless it is asked for, and an image is taken' , () =>
    {
        expect( makeZone( { screenCapture : false } ).button() ).toBe( null ) ;
        expect( makeZone( { accept : '.pdf' } ).button() ).toBe( null ) ;
        expect( makeZone().button() ).not.toBe( null ) ;
    } ) ;

    test( 'looked at before it is taken, and given up' , async () =>
    {
        const zone = makeZone() ;

        await accept( zone.press() ) ;

        expect( zone.got ).toEqual( [] ) ;
        expect( zone.review() ).toMatchObject( { agree : 'Keep this image' , presentation : 'fullscreen' , title : 'Check the capture' } ) ;

        zone.review().onDone( null ) ;
        await settle() ;
        expect( zone.got ).toEqual( [] ) ;

        await accept( zone.press() ) ;
        await zone.keep() ;
        expect( zone.got ).toEqual( [ [ 'capture' ] ] ) ;
    } ) ;

    test( 'the shape of an avatar is not imposed, unless it is required' , async () =>
    {
        const free = makeZone( { crop : { aspect : 2 , round : true , title : 'Avatar' } } ) ;
        await accept( free.press() ) ;
        expect( free.review() ).toMatchObject( { aspect : undefined , round : false } ) ;

        // Cropped again from the list : the words are those of the host.
        await free.keep() ;
        free.crop() ;
        await settle() ;
        expect( free.review() ).toMatchObject( { aspect : 2 , round : true , title : 'Avatar' } ) ;
        expect( free.review().agree ).toBe( undefined ) ;

        const imposed = makeZone( { crop : { presentation : 'modal' , required : true , round : true } } ) ;
        await accept( imposed.press() ) ;
        expect( imposed.review() ).toMatchObject( { presentation : 'modal' , round : true } ) ;
    } ) ;

    test( 'annotated before it is taken, and an annotation given up goes back to the check' , async () =>
    {
        const plain = makeZone() ;
        await accept( plain.press() ) ;
        expect( plain.review().next ).toBe( undefined ) ;

        const zone = makeZone( { annotate : { tools : [ 'arrow' ] } } ) ;
        await accept( zone.press() ) ;
        expect( zone.review() ).toMatchObject( { event : 'onCrop' , next : 'Annotate' } ) ;

        const cropped = image( 'cropped.jpg' ) ;

        await zone.next( cropped ) ;
        expect( zone.review() ).toMatchObject( { event : 'onSave' , file : cropped , tools : [ 'arrow' ] } ) ;

        zone.review().onDone( null ) ;
        await settle() ;
        expect( zone.review().event ).toBe( 'onCrop' ) ;
        expect( zone.got ).toEqual( [] ) ;

        await zone.next( cropped ) ;
        zone.review().onDone( { annotations : [ { id : 1 } ] , file : image( 'annotated.jpg' ) , height : 10 , width : 10 } ) ;
        await settle() ;
        expect( zone.got ).toEqual( [ [ 'annotated' ] ] ) ;
        expect( zone.review() ).toBe( undefined ) ;
    } ) ;

    test( 'a file chosen while the browser asks is not lost' , async () =>
    {
        const zone    = makeZone( { crop : { required : true } } ) ;
        const pressed = zone.press() ;

        zone.choose( 'chosen.jpg' ) ;
        await settle() ;
        expect( zone.review().file.name ).toBe( 'chosen.jpg' ) ;

        await accept( pressed ) ;
        expect( zone.review().file.name ).toBe( 'chosen.jpg' ) ;

        await zone.keep() ;
        expect( zone.review().file.name ).toStartWith( 'capture-' ) ;

        await zone.keep() ;
        expect( zone.got ).toEqual( [ [ 'chosen' ] , [ 'chosen' , 'capture' ] ] ) ;
    } ) ;

    test( 'never more than maxFiles' , async () =>
    {
        const zone    = makeZone( { maxFiles : 1 , prepare : () => settle( 60 ) } ) ;
        const pressed = zone.press() ;

        zone.choose( 'chosen.jpg' ) ;
        await accept( pressed ) ;
        await settle( 80 ) ;

        expect( zone.got ).toEqual( [ [ 'chosen' ] ] ) ;
        expect( zone.review() ).toBe( undefined ) ;
        expect( zone.error() ).not.toBe( null ) ;
    } ) ;

    test( 'nothing for a zone disabled, or out of sight, meanwhile' , async () =>
    {
        const sent    = makeZone() ;
        const pressed = sent.press() ;
        sent.host.disabled = true ;
        await accept( pressed ) ;
        expect( sent.review() ).toBe( undefined ) ;

        const closed = makeZone() ;
        await accept( closed.press( { checkVisibility : () => false } ) ) ;
        expect( closed.review() ).toBe( undefined ) ;
    } ) ;

    test( 'a failure is said, until something else is taken' , async () =>
    {
        const zone    = makeZone() ;
        const pressed = zone.press() ;

        answer.refuse( new Error( 'busy' ) ) ;
        await pressed ;
        expect( zone.error() ).not.toBe( null ) ;

        zone.choose( 'chosen.jpg' ) ;
        await settle() ;
        expect( zone.error() ).toBe( null ) ;
    } ) ;
} ) ;
