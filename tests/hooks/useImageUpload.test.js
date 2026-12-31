import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import useImageUpload from '../../src/components/inputs/markdown/useImageUpload' ;

import { runHook } from '../support/hook' ;

const wait = () => new Promise( resolve => { setTimeout( resolve , 5 ) ; } ) ;

/** A field with the history of a browser : what is written takes away what was to redo. */
const makeField = () =>
{
    const past = [] ;
    const next = [] ;

    const listeners = [] ;

    const field =
    {
        dispatchEvent : () => {} ,
        getRootNode   : () => ( { activeElement : field } ) ,
        matches       : () => false ,
        maxLength     : -1 ,
        onInput       : run => { listeners.push( run ) ; } ,
        readOnly      : false ,
        scrollTop     : 0 ,
        selectionEnd  : 0 ,
        selectionStart : 0 ,
        setSelectionRange : ( from , to ) => { field.selectionStart = from ; field.selectionEnd = to ; } ,
        value         : '' ,
    } ;

    const tell = inputType => { for ( const run of listeners ) { run( { nativeEvent : { inputType } } ) ; } } ;

    const move = ( from , to , inputType ) =>
    {
        if ( from.length > 0 )
        {
            to.push( field.value ) ;
            field.value = from.pop() ;
            tell( inputType ) ;
        }
    } ;

    field.run = ( command , _ , text = '' ) =>
    {
        if ( command === 'undo' ) { move( past , next , 'historyUndo' ) ; }
        else if ( command === 'redo' ) { move( next , past , 'historyRedo' ) ; }
        else
        {
            past.push( field.value ) ;
            next.length = 0 ;

            const { selectionEnd , selectionStart , value } = field ;

            field.value = value.slice( 0 , selectionStart ) + text + value.slice( selectionEnd ) ;
            field.setSelectionRange( selectionStart + text.length , selectionStart + text.length ) ;
            tell( 'insertText' ) ;
        }

        return true ;
    } ;

    return field ;
} ;

describe( 'an image put in a Markdown field' , () =>
{
    let field , hook , kept , sent ;

    const add = ( ...names ) => hook.current.add( names.map( name => ( { name , type : 'image/png' } ) ) ) ;

    const arrive = async name => { sent.get( name )( `/${ name }` ) ; await wait() ; hook.render() ; await wait() ; } ;

    const press = async command =>
    {
        // The browser has the key when the hook does not take it.
        if ( command !== 'redo' || !hook.current.onRedo() ) { field.run( command ) ; }

        await wait() ;

        return field.value ;
    } ;

    beforeEach( () =>
    {
        kept  = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;
        field = makeField() ;
        sent  = new Map() ;

        globalThis.document = { execCommand : field.run } ;

        const ref    = { current : field } ;
        const upload = ( { name } ) => new Promise( resolve => { sent.set( name , resolve ) ; } ) ;

        hook = runHook( () => useImageUpload( { field : ref , sending : 'Sending {0}' , setValue : () => {} , upload , value : field.value } ) ) ;

        field.onInput( event => { hook.current.onInput( event ) ; } ) ;
        field.onInput( () => { hook.render() ; } ) ;
    } ) ;

    afterEach( () =>
    {
        if ( kept ) { Object.defineProperty( globalThis , 'document' , kept ) ; }
        else { delete globalThis.document ; }
    } ) ;

    test( 'goes with one undo, and comes back with one redo' , async () =>
    {
        add( 'a.png' ) ;
        await arrive( 'a.png' ) ;

        expect( field.value ).toBe( '![a](/a.png)' ) ;
        expect( await press( 'undo' ) ).toBe( '' ) ;
        expect( await press( 'redo' ) ).toBe( '![a](/a.png)' ) ;
        expect( await press( 'undo' ) ).toBe( '' ) ;
    } ) ;

    test( 'comes back beside another put with it' , async () =>
    {
        add( 'a.png' , 'b.png' ) ;
        await arrive( 'a.png' ) ;
        await arrive( 'b.png' ) ;

        const both = '![a](/a.png)\n\n![b](/b.png)' ;

        expect( field.value ).toBe( both ) ;
        expect( await press( 'undo' ) ).toBe( '![a](/a.png)\n\n' ) ;
        expect( await press( 'redo' ) ).toBe( both ) ;

        await press( 'undo' ) ;
        expect( await press( 'undo' ) ).toBe( '' ) ;
        expect( await press( 'redo' ) ).toBe( '![a](/a.png)\n\n' ) ;
        expect( await press( 'redo' ) ).toBe( both ) ;
        expect( field.selectionStart ).toBe( both.length ) ;
    } ) ;

    test( 'comes back before the words typed while it was sent' , async () =>
    {
        add( 'a.png' ) ;
        field.run( 'insertText' , false , ' more' ) ;
        await arrive( 'a.png' ) ;

        expect( field.value ).toBe( '![a](/a.png) more' ) ;
        expect( await press( 'undo' ) ).toBe( ' more' ) ;
        expect( await press( 'redo' ) ).toBe( '![a](/a.png) more' ) ;
    } ) ;

    test( 'stays away when the redo is for other words' , async () =>
    {
        add( 'a.png' ) ;
        field.run( 'insertText' , false , ' more' ) ;
        await arrive( 'a.png' ) ;
        await press( 'undo' ) ;

        field.setSelectionRange( 5 , 5 ) ;
        field.run( 'insertText' , false , '!' ) ;

        expect( await press( 'undo' ) ).toBe( ' more' ) ;
        expect( await press( 'redo' ) ).toBe( ' more!' ) ;
        expect( await press( 'redo' ) ).toBe( ' more!' ) ;
    } ) ;
} ) ;
