import '../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import PagedPickerModal from '../../src/components/pickers/PagedPickerModal' ;

import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;

const MEMBER = { _key : 'm1' , name : 'Zoé' } ;

const loader = () => new Promise( () => {} ) ;

let mounted ;

afterEach( () =>
{
    mounted?.unmount() ;
    mounted = null ;
} ) ;

/** What the picker hands to the left of its footer. */
const startOf = props =>
{
    mounted = runHook( () => PagedPickerModal( { loader , ...props } ) ) ;

    return mounted.current.props.footerNode.props.start ;
} ;

const markupOf = node => renderToStaticMarkup( withLocale( {} , node ) ) ;

describe( 'PagedPickerModal, the way back to no choice' , () =>
{
    test( 'a button of the footer, while a row is chosen' , () =>
    {
        const markup = markupOf( startOf( { clearLabel : 'Nobody' , value : MEMBER } ) ) ;

        expect( markup ).toContain( 'Nobody' ) ;
        expect( markup ).toContain( 'type="button"' ) ;
        expect( markup ).toMatch( /<svg [^>]*aria-hidden="true"/ ) ;
    } ) ;

    test( 'nothing without a chosen row, nor without a label' , () =>
    {
        expect( startOf( { clearLabel : 'Nobody' } ) ).toBeNull() ;
        expect( startOf( { clearLabel : 'Nobody' , value : null } ) ).toBeNull() ;
        expect( startOf( { value : MEMBER } ) ).toBeNull() ;
    } ) ;

    test( 'the list has no row for it' , () =>
    {
        startOf( { clearLabel : 'Nobody' , value : MEMBER } ) ;

        expect( findElement( mounted.current.props.children , element => element.props.children === 'Nobody' ) ).toBeNull() ;
    } ) ;

    test( 'a click answers null, then closes' , () =>
    {
        const calls = [] ;

        const button = startOf
        ( {
            clearLabel : 'Nobody' ,
            onClose    : () => calls.push( 'close' ) ,
            onSelect   : row => calls.push( row ) ,
            value      : MEMBER ,
        } ) ;

        button.props.onClick() ;

        expect( calls ).toEqual( [ null , 'close' ] ) ;
    } ) ;

    test( 'its icon is the one of the caller' , () =>
    {
        const Icon = props => <svg { ...props } data-icon="mine" /> ;

        expect( markupOf( startOf( { clearIcon : Icon , clearLabel : 'Keep' , value : MEMBER } ) ) ).toContain( 'data-icon="mine"' ) ;
    } ) ;
} ) ;
