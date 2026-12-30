import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import SkipLinks from '../../src/components/links/SkipLinks' ;

import { findElement , runHook } from '../support/hook' ;

const NAMES = [ 'document' , 'getComputedStyle' ] ;

const ITEMS = [ { id : 'content' , label : 'Skip to content' } , { className : 'max-lg:hidden' , id : 'menu' , label : 'Skip to menu' } ] ;

describe( 'the first links of a page' , () =>
{
    let kept , part , frame ;

    const press = ( item , event = {} ) =>
    {
        const { current } = runHook( () => SkipLinks( { items : [ item ] } ) ) ;

        const link = findElement( current , ( { type } ) => type === 'a' ) ;

        let prevented = false ;

        link.props.onClick( { button : 0 , preventDefault : () => { prevented = true ; } , ...event } ) ;

        return prevented ;
    } ;

    beforeEach( () =>
    {
        kept = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

        const attributes = new Set() ;

        part =
        {
            addEventListener      : () => {} ,
            focus                 : options => { document.activeElement = part ; part.options = options ; } ,
            getBoundingClientRect : () => ( { height : 50 , top : 300 } ) ,
            getClientRects        : () => [ {} ] ,
            hasAttribute          : name => attributes.has( name ) ,
            style                 : {} ,
            get tabIndex() { return -1 ; } ,
            set tabIndex( _ ) { attributes.add( 'tabindex' ) ; } ,
        } ;

        frame =
        {
            asked                 : [] ,
            children              : [] ,
            clientHeight          : 100 ,
            clientTop             : 0 ,
            contains              : () => true ,
            getBoundingClientRect : () => ( { top : 0 } ) ,
            scrollHeight          : 1000 ,
            scrollTo              : options => { frame.asked.push( options ) ; } ,
            scrollTop             : 0 ,
        } ;

        globalThis.document = { activeElement : null , body : {} , getElementById : id => id === 'content' ? part : null , querySelectorAll : () => [ frame ] , scrollingElement : null } ;
        globalThis.getComputedStyle = () => ( { overflowY : 'auto' , position : 'static' , scrollMarginTop : '0px' , scrollPaddingTop : 'auto' , top : 'auto' } ) ;
    } ) ;

    afterEach( () =>
    {
        for ( const [ name , descriptor ] of kept )
        {
            descriptor ? Object.defineProperty( globalThis , name , descriptor ) : delete globalThis[ name ] ;
        }
    } ) ;

    test( 'are plain links before the page is ready' , () =>
    {
        const html = renderToStaticMarkup( <SkipLinks items={ ITEMS } /> ) ;

        expect( html ).toContain( 'href="#content"' ) ;
        expect( html ).toContain( 'href="#menu"' ) ;
        expect( html ).toContain( 'max-lg:hidden' ) ;
        expect( renderToStaticMarkup( <SkipLinks items={ [] } /> ) ).toBe( '' ) ;
    } ) ;

    test( 'give the focus to the part, and bring it up' , () =>
    {
        expect( press( ITEMS[ 0 ] ) ).toBe( true ) ;
        expect( document.activeElement ).toBe( part ) ;
        expect( part.options ).toEqual( { preventScroll : true } ) ;
        expect( frame.asked ).toEqual( [ { behavior : 'instant' , top : 300 } ] ) ;
    } ) ;

    test( 'go to what is found in the part' , () =>
    {
        let focused = 0 ;

        press( { ...ITEMS[ 0 ] , find : given => given === part ? { focus : () => { focused++ ; } } : null } ) ;

        expect( focused ).toBe( 1 ) ;
        expect( document.activeElement ).toBe( null ) ;
    } ) ;

    test( 'go to the part itself when nothing is found in it' , () =>
    {
        press( { ...ITEMS[ 0 ] , find : () => null } ) ;

        expect( document.activeElement ).toBe( part ) ;
    } ) ;

    test( 'are left to the browser for a part that is not there, or in a new tab' , () =>
    {
        expect( press( ITEMS[ 1 ] ) ).toBe( false ) ;
        expect( press( ITEMS[ 0 ] , { metaKey : true } ) ).toBe( false ) ;
        expect( document.activeElement ).toBe( null ) ;
    } ) ;
} ) ;
