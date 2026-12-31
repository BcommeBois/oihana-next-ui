import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import * as lu from 'react-icons/lu' ;
import * as md from 'react-icons/md' ;

import IconFamilyCards from '../../src/components/pickers/IconFamilyCards' ;
import IconGrid        from '../../src/components/pickers/IconGrid' ;
import IconPickerModal , { ALL_ICONS } from '../../src/components/pickers/IconPickerModal' ;
import GroupBrowser    from '../../src/components/panels/GroupBrowser' ;
import InputSearch     from '../../src/components/inputs/InputSearch' ;

import { findElement , runHook } from '../support/hook' ;

const before = globalThis.window ;

let mounted ;

// A touch screen : the search does not take the focus.
beforeEach( () =>
{
    globalThis.window = { matchMedia : () => ( { addEventListener : () => {} , addListener : () => {} , matches : false , removeEventListener : () => {} , removeListener : () => {} } ) } ;
} ) ;

afterEach( () =>
{
    mounted?.unmount() ;
    mounted = null ;

    if ( before === undefined )
    {
        delete globalThis.window ;
    }
    else
    {
        globalThis.window = before ;
    }
} ) ;

/** The families, and those that were loaded. */
const makeFamilies = () =>
{
    const asked = [] ;

    const load = ( id , module ) => () =>
    {
        asked.push( id ) ;
        return Promise.resolve( module ) ;
    } ;

    return { asked , families : [ { id : 'lu' , label : 'Lucide' , load : load( 'lu' , lu ) } , { id : 'md' , label : 'Material' , load : load( 'md' , md ) } ] } ;
} ;

const settle = () => new Promise( resolve => setTimeout( resolve , 5 ) ) ;

const mount = async props =>
{
    mounted = runHook( () => IconPickerModal( props ) ) ;
    await settle() ;
} ;

const part    = match => findElement( mounted.current , match ) ;
const browser = () => part( ( { type } ) => type === GroupBrowser ).props ;
const footer  = () => part( ( { props } ) => props.footerNode ).props.footerNode.props ;
const control = label => part( ( { props } ) => props.ariaLabel === label )?.props ;
const grid    = ( id = ALL_ICONS ) => findElement( browser().children( browser().searching ? null : id ) , ( { type } ) => type === IconGrid )?.props ;

describe( 'IconPickerModal' , () =>
{
    test( 'loads a family when it is looked at' , async () =>
    {
        const { asked , families } = makeFamilies() ;

        await mount( { families } ) ;

        expect( asked ).toEqual( [ 'lu' ] ) ;
        expect( grid().items.length ).toBe( Object.keys( lu ).length ) ;

        control( 'Icon family' ).onChange( 'md' ) ;
        await settle() ;

        expect( asked ).toEqual( [ 'lu' , 'md' ] ) ;
        expect( grid().items.length ).toBeLessThan( Object.keys( md ).length * 0.6 ) ;
    } ) ;

    test( 'opens on the family of the current icon, marked, in its style' , async () =>
    {
        const { asked , families } = makeFamilies() ;

        await mount( { families , value : { family : 'md' , name : 'MdOutlineHome' } } ) ;

        expect( asked ).toEqual( [ 'md' ] ) ;
        expect( grid().value ).toBe( 'home' ) ;
        expect( control( 'Icon style' ).value ).toBe( 'outline' ) ;
        expect( footer().agreeDisabled ).toBe( true ) ;
    } ) ;

    test( 'gives the name and the drawing of the icon, then closes' , async () =>
    {
        const { families } = makeFamilies() ;

        const calls = [] ;

        await mount( { families , onClose : () => calls.push( 'close' ) , onSelect : icon => calls.push( icon ) } ) ;

        grid().onSelect( 'house' ) ;

        expect( calls ).toEqual( [] ) ;
        expect( footer().agreeDisabled ).toBe( false ) ;

        footer().onAgree() ;

        expect( calls[ 0 ] ).toMatchObject( { family : 'lu' , name : 'LuHouse' } ) ;
        expect( calls[ 0 ].svg ).toStartWith( '<svg xmlns=' ) ;
        expect( calls[ 0 ].src ).toStartWith( 'data:image/svg+xml,' ) ;
        expect( calls.slice( 1 ) ).toEqual( [ 'close' ] ) ;
    } ) ;

    test( 'the other style of the current icon is a choice' , async () =>
    {
        const { families } = makeFamilies() ;

        let picked ;

        await mount( { families , onSelect : icon => { picked = icon ; } , value : { family : 'md' , name : 'MdOutlineHome' } } ) ;

        control( 'Icon style' ).onChange( 'solid' ) ;
        footer().onAgree() ;

        expect( picked.name ).toBe( 'MdHome' ) ;
    } ) ;

    test( 'a search crosses the themes, a theme ends it' , async () =>
    {
        const { families } = makeFamilies() ;

        await mount( { families , keywords : { caddie : 'cart' } } ) ;

        part( ( { type } ) => type === InputSearch ).props.onChange( 'caddie' ) ;

        expect( browser().searching ).toBe( true ) ;
        expect( grid().items.map( ( { key } ) => key ) ).toEqual( [ 'shopping cart' ] ) ;

        browser().onChange( 'food' ) ;

        expect( browser().searching ).toBe( false ) ;
        expect( grid( 'food' ).items.map( ( { key } ) => key ) ).toContain( 'pizza' ) ;
    } ) ;

    test( 'takes the icon away' , async () =>
    {
        const { families } = makeFamilies() ;

        const calls = [] ;

        await mount( { clearLabel : 'Nothing' , families , onSelect : icon => calls.push( icon ) , value : { family : 'lu' , name : 'LuHouse' } } ) ;

        findElement( footer().start , ( { props } ) => props[ 'aria-label' ] === 'Nothing' ).props.onClick() ;

        expect( calls ).toEqual( [ null ] ) ;
    } ) ;

    test( 'a family that does not load can be asked for again' , async () =>
    {
        let tries = 0 ;

        const load = () => ( ++tries > 1 ? Promise.resolve( lu ) : Promise.reject( new Error( 'offline' ) ) ) ;

        await mount( { families : [ { id : 'lu' , label : 'Lucide' , load } ] } ) ;

        const alert = findElement( browser().children( ALL_ICONS ) , ( { props } ) => props.role === 'alert' ) ;

        findElement( alert , ( { props } ) => props.onClick ).props.onClick() ;
        await settle() ;

        expect( tries ).toBe( 2 ) ;
        expect( grid().items.length ).toBeGreaterThan( 0 ) ;
        expect( control( 'Icon family' ) ).toBeUndefined() ;
    } ) ;

    test( 'families that come after the window are loaded' , async () =>
    {
        const { asked , families } = makeFamilies() ;

        const props = { families : [] } ;

        await mount( props ) ;

        expect( grid() ).toBeUndefined() ;
        expect( findElement( browser().children( ALL_ICONS ) , ( { props : { role } } ) => role === 'status' ) ).toBeNull() ;

        props.families = families ;
        browser().onChange( 'food' ) ; // Draws again.
        await settle() ;

        expect( asked ).toEqual( [ 'lu' ] ) ;
        expect( grid( 'food' ).items.length ).toBeGreaterThan( 0 ) ;
    } ) ;

    test( 'more than three families unfold, and fold once one is chosen' , async () =>
    {
        const { asked , families } = makeFamilies() ;

        await mount( { families : [ ...families , { ...families[ 0 ] , id : 'a' } , { ...families[ 0 ] , id : 'b' } ] } ) ;

        const cards  = () => part( ( { type } ) => type === IconFamilyCards ).props ;
        const button = () => part( ( { props } ) => props[ 'aria-controls' ] ).props ;

        expect( control( 'Icon family' ) ).toBeUndefined() ;
        expect( button()[ 'aria-controls' ] ).toBe( cards().id ) ;
        expect( cards().open ).toBe( false ) ;

        button().onClick() ;

        expect( cards().open ).toBe( true ) ;
        expect( button()[ 'aria-expanded' ] ).toBe( true ) ;

        cards().onSelect( 'md' ) ;
        await settle() ;

        expect( asked ).toEqual( [ 'lu' , 'md' ] ) ;
        expect( cards() ).toMatchObject( { open : false , value : 'md' } ) ;
    } ) ;
} ) ;
