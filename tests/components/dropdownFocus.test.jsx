import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import DisplayDropDown from '../../src/components/dropDowns/DisplayDropDown' ;
import Dropdown        from '../../src/components/dropDowns/Dropdown' ;
import useFocusTrigger from '../../src/components/dropDowns/useFocusTrigger' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import { findElement , runHook } from '../support/hook' ;

const kept = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;

const button = { focus : () => { document.activeElement = button ; } } ;
const list   = { contains : node => node === 'a row' } ;

const box = { contains : () => true , querySelector : selector => selector === '.dropdown-content' ? list : button } ;

const isTrigger = ( { props } ) => props[ 'aria-expanded' ] !== undefined ;

/** Opens a menu, with the focus on one of its rows. */
const open = ( Component , props ) =>
{
    const view = runHook( () => Component( props ) , new Map( [ [ LocaleContext , { getLocale : ( _ , otherwise ) => otherwise } ] ] ) ) ;

    view.current.props.ref.current = box ;
    findElement( view.current , isTrigger ).props.onClick() ;
    document.activeElement = 'a row' ;

    return view ;
} ;

const isOpen = view => findElement( view.current , isTrigger ).props[ 'aria-expanded' ] ;

describe( 'the focus, once a menu closes' , () =>
{
    let listeners ;

    beforeEach( () =>
    {
        listeners = {} ;

        Object.defineProperty( globalThis , 'document' ,
        {
            configurable : true ,
            value : { addEventListener : ( type , run ) => { listeners[ type ] = run ; } , removeEventListener : () => {} } ,
        } ) ;
    } ) ;

    afterEach( () =>
    {
        delete globalThis.document ;
        if ( kept ) { Object.defineProperty( globalThis , 'document' , kept ) ; }
    } ) ;

    test( 'goes back to the button from a row, and stays anywhere else' , () =>
    {
        const focusTrigger = node => runHook( () => useFocusTrigger( { current : node } ) ).current() ;

        for ( const [ from , to ] of [ [ 'a row' , button ] , [ 'a dialog' , 'a dialog' ] ] )
        {
            document.activeElement = from ;
            focusTrigger( box ) ;
            expect( document.activeElement ).toBe( to ) ;
        }

        // A menu already closed, or gone.
        document.activeElement = 'a row' ;
        focusTrigger( { querySelector : () => null } ) ;
        focusTrigger( null ) ;
        expect( document.activeElement ).toBe( 'a row' ) ;
    } ) ;

    test( 'of a Dropdown : a choice, then Escape' , () =>
    {
        const view = open( Dropdown , { items : [ { label : 'Copy' , onClick : () => {} } ] , label : 'Menu' } ) ;

        findElement( view.current , ( { props , type } ) => type === 'button' && !isTrigger( { props } ) ).props.onClick( {} ) ;
        expect( [ isOpen( view ) , document.activeElement ] ).toEqual( [ false , button ] ) ;

        const again = open( Dropdown , { items : [] , label : 'Menu' } ) ;

        listeners.keydown( { key : 'Escape' } ) ;
        expect( [ isOpen( again ) , document.activeElement ] ).toEqual( [ false , button ] ) ;
    } ) ;

    test( 'of a Dropdown whose row opens a dialog : the dialog keeps it' , () =>
    {
        const view = open( Dropdown , { items : [ { label : 'Rename' , onClick : () => { document.activeElement = 'a dialog' ; } } ] , label : 'Menu' } ) ;

        findElement( view.current , ( { props , type } ) => type === 'button' && !isTrigger( { props } ) ).props.onClick( {} ) ;
        expect( [ isOpen( view ) , document.activeElement ] ).toEqual( [ false , 'a dialog' ] ) ;
    } ) ;

    test( 'of a DisplayDropDown, that says its current mode' , () =>
    {
        const { props , type : View } = DisplayDropDown( { onChange : () => {} , value : 'flex' } ) ;

        const view = open( View , props ) ;
        const row  = current => findElement( view.current , ( { props : own , type } ) => type === 'button' && !isTrigger( { props : own } ) && !!own.disabled === current ) ;

        expect( row( true ).props[ 'aria-current' ] ).toBe( 'true' ) ;

        row( false ).props.onClick() ;
        expect( [ isOpen( view ) , document.activeElement ] ).toEqual( [ false , button ] ) ;
    } ) ;
} ) ;
