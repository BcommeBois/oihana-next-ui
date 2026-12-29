import '../support/react' ;

import { useRef , useState } from 'react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import DisplayDropDown from '../../src/components/dropDowns/DisplayDropDown' ;
import Dropdown        from '../../src/components/dropDowns/Dropdown' ;
import useFocusTrigger from '../../src/components/dropDowns/useFocusTrigger' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import { boxOf , button , ROW , stand } from '../support/focus' ;
import { findElement , runHook }        from '../support/hook' ;

const isTrigger = ( { props } ) => props[ 'aria-expanded' ] !== undefined ;

const isOpen = view => findElement( view.current , isTrigger ).props[ 'aria-expanded' ] ;

const rowOf = ( view , match = () => true ) => findElement( view.current , ( { props , type } ) => type === 'button' && !isTrigger( { props } ) && match( props ) ) ;

describe( 'the focus, once a menu closes' , () =>
{
    let page ;

    beforeEach( () => { page = stand() ; } ) ;
    afterEach( () => page.leave() ) ;

    /** Opens a menu, with the focus on one of its rows. */
    const open = ( Component , props ) =>
    {
        const view = runHook( () => Component( props ) , new Map( [ [ LocaleContext , { getLocale : ( _ , otherwise ) => otherwise } ] ] ) ) ;

        page.watch( () => isOpen( view ) ) ;

        view.current.props.ref.current = boxOf( () => isOpen( view ) ) ;
        findElement( view.current , isTrigger ).props.onClick() ;
        document.activeElement = ROW ;

        return view ;
    } ;

    test( 'goes back to the button from a row, and stays anywhere else' , () =>
    {
        /** Where the focus is, after a list asked to close from `from`, and `then` took it or not. */
        const closed = ( from , then = from ) =>
        {
            const view = runHook( () =>
            {
                const box = useRef( null ) ;
                const [ shown , setShown ] = useState( true ) ;
                return { box , keepFocus : useFocusTrigger( box , shown ) , setShown , shown } ;
            } ) ;

            page.watch( () => view.current.shown ) ;
            view.current.box.current = boxOf( () => view.current.shown ) ;

            document.activeElement = from ;
            view.current.keepFocus() ;
            document.activeElement = then ;
            view.current.setShown( false ) ;
            page.frame() ;

            return document.activeElement ;
        } ;

        expect( closed( ROW ) ).toBe( button ) ;
        expect( button.options ).toEqual( { preventScroll : true } ) ;
        expect( closed( ROW , 'a dialog' ) ).toBe( 'a dialog' ) ;
        expect( closed( 'a field' ) ).toBe( 'a field' ) ;
        expect( closed( page.page ) ).toBe( page.page ) ;
    } ) ;

    test( 'of a Dropdown : a choice, then Escape' , () =>
    {
        const view = open( Dropdown , { items : [ { label : 'Copy' , onClick : () => {} } ] , label : 'Menu' } ) ;

        rowOf( view ).props.onClick( {} ) ;
        expect( [ isOpen( view ) , document.activeElement ] ).toEqual( [ false , button ] ) ;

        const again = open( Dropdown , { items : [] , label : 'Menu' } ) ;

        page.listeners.keydown( { key : 'Escape' } ) ;
        expect( [ isOpen( again ) , document.activeElement ] ).toEqual( [ false , button ] ) ;
    } ) ;

    test( 'of a Dropdown whose row opens a dialog : the dialog keeps it' , () =>
    {
        const view = open( Dropdown , { items : [ { label : 'Rename' , onClick : () => { document.activeElement = 'a dialog' ; } } ] , label : 'Menu' } ) ;

        rowOf( view ).props.onClick( {} ) ;
        expect( [ isOpen( view ) , document.activeElement ] ).toEqual( [ false , 'a dialog' ] ) ;
    } ) ;

    test( 'is back before the row acts : a dialog keeps it, then returns it to the button' , () =>
    {
        let before = null ;

        const view = open( Dropdown , { items : [ { label : 'Rename' , onClick : () => { before = document.activeElement ; } } ] , label : 'Menu' } ) ;

        rowOf( view ).props.onClick( {} ) ;
        expect( before ).toBe( button ) ;
    } ) ;

    test( 'of a Dropdown its owner keeps open : the row keeps it' , () =>
    {
        const asked = [] ;

        const view = open( Dropdown , { items : [ { label : 'Bold' } ] , label : 'Style' , onOpenChange : next => asked.push( next ) , open : true } ) ;

        rowOf( view ).props.onClick( {} ) ;
        expect( asked.at( -1 ) ).toBe( false ) ;

        page.frame() ;
        expect( document.activeElement ).toBe( ROW ) ;
    } ) ;

    test( 'of a DisplayDropDown, that says its current mode' , () =>
    {
        const { props , type : View } = DisplayDropDown( { onChange : () => {} , value : 'flex' } ) ;

        const view = open( View , props ) ;

        expect( rowOf( view , ( { disabled } ) => disabled ).props[ 'aria-current' ] ).toBe( 'true' ) ;

        rowOf( view , ( { disabled } ) => !disabled ).props.onClick() ;
        expect( [ isOpen( view ) , document.activeElement ] ).toEqual( [ false , button ] ) ;
    } ) ;
} ) ;
