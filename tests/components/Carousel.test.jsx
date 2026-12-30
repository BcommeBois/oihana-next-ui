import '../support/react' ;

import { afterAll , describe , expect , test } from 'bun:test' ;

import { Fragment } from 'react' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Carousel from '../../src/components/layouts/Carousel' ;

import { findElement , runHook } from '../support/hook' ;

const cardsOf = count => Array.from( { length : count } , ( _ , rank ) => <p key={ rank }>card { rank }</p> ) ;

const markup = props => renderToStaticMarkup( <Carousel { ...props } /> ) ;

const kept = [ 'document' , 'getComputedStyle' , 'requestAnimationFrame' ].map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

/** A row in a frame of `width`, its cards 100 wide with 10 between them, and its padding of 4. */
const open = ( { count = 10 , direction = 'ltr' , links = true , over = 0 , width = 340 , ...props } = {} ) =>
{
    const { props : given , type : Row } = Carousel( { children : cardsOf( count ) , ...props } ) ;

    const listeners = [] ;

    const node =
    {
        addEventListener      : ( _ , run ) => listeners.push( run ) ,
        clientWidth           : width ,
        getBoundingClientRect : () => ( { left : 0 , right : width } ) ,
        querySelector         : () => links ? {} : null ,
        removeEventListener   : () => {} ,
        scrollLeft            : 0 ,
        scrollWidth           : count * 110 - 2 + over ,
        style                 : {} ,
    } ;

    const focused = [] ;

    const sign = direction === 'rtl' ? -1 : 1 ;

    node.children = Array.from( { length : count } , ( _ , rank ) => (
    {
        getBoundingClientRect : () =>
        {
            const near = 4 + rank * 110 - Math.abs( node.scrollLeft ) ;
            const left = sign > 0 ? near : width - near - 100 ;
            return { left , right : left + 100 , width : 100 } ;
        } ,
        addEventListener : () => {} ,
        contains         : target => target.rank === rank ,
        focus            : () => focused.push( rank ) ,
        hasAttribute     : () => false ,
        removeAttribute  : () => {} ,
        style            : {} ,
        tabIndex         : -1 ,
    } ) ) ;

    const asked = [] ;

    node.scrollTo = ( { left } ) => asked.push( left ) ;

    globalThis.requestAnimationFrame = run => run() ;
    globalThis.getComputedStyle = () => ( { direction , overflowX : 'auto' , overflowY : 'auto' , scrollPaddingInlineStart : 'auto' } ) ;

    // The ref is there before the first effect, as on a page.
    let strip = null ;

    const view = runHook( () =>
    {
        const tree = Row( given ) ;
        strip = findElement( tree , ( { type } ) => type === 'ul' ) ;
        strip.props.ref.current = node ;
        return tree ;
    } ) ;

    const button = name => findElement( view.current , ( { props : own } ) => own.title === name ) ;

    return {
        asked ,
        button ,
        /** The Tab key, or a press, reaches something in a card. */
        focus : ( rank , seen = true ) => strip.props.onFocus( { target : { matches : () => seen , rank } } ) ,
        /** The browser gets there. */
        land  : ( left = asked.at( -1 ) ) => { node.scrollLeft = left ; strip.props.onScroll() ; } ,
        focused ,
        /** A key pressed on a button. */
        key   : ( name , event ) => button( name ).props.onKeyDown?.( event ) ,
        press : name => button( name ).props.onClick?.() ,
        strip : () => strip ,
    } ;
} ;

describe( 'Carousel' , () =>
{
    afterAll( () =>
    {
        for ( const [ name , descriptor ] of kept )
        {
            delete globalThis[ name ] ;
            if ( descriptor ) { Object.defineProperty( globalThis , name , descriptor ) ; }
        }
    } ) ;

    test( 'a list, in a region that has the name of its title' , () =>
    {
        const html = markup( { action : <a href="/all">All</a> , children : cardsOf( 3 ) , title : 'Close to this one' } ) ;

        const [ , id ] = html.match( /<section aria-labelledby="([^"]+)"/ ) ;

        expect( html ).toContain( `id="${ id }">Close to this one</h2>` ) ;
        expect( html ).toContain( 'role="list"' ) ;
        expect( html.match( /<li /g ) ).toHaveLength( 3 ) ;
        expect( html ).toContain( '<a href="/all">All</a>' ) ;
    } ) ;

    test( '`label` names it without a title, and `titleAs` gives the level of the title' , () =>
    {
        expect( markup( { children : cardsOf( 1 ) , label : 'The week' } ) ).toContain( '<section aria-label="The week"' ) ;
        expect( markup( { children : cardsOf( 1 ) , title : 'The week' , titleAs : 'h4' } ) ).toContain( '</h4>' ) ;
    } ) ;

    test( 'nothing without a card' , () =>
    {
        expect( markup( { title : 'Empty' } ) ).toBe( '' ) ;
        expect( markup( { children : [ null , false ] , title : 'Empty' } ) ).toBe( '' ) ;
    } ) ;

    test( 'a card leaves room for the next one' , () =>
    {
        expect( markup( { children : cardsOf( 1 ) } ) ).toContain( 'width:min( 16rem , 85% )' ) ;
        expect( markup( { children : cardsOf( 1 ) , itemWidth : 120 } ) ).toContain( 'width:min( 120px , 85% )' ) ;
    } ) ;

    test( 'the buttons go on by the cards that are seen whole, and stop at the ends' , () =>
    {
        const row = open() ;

        expect( row.button( 'Previous' ).props[ 'aria-disabled' ] ).toBe( true ) ;

        row.press( 'Previous' ) ;
        expect( row.asked ).toEqual( [] ) ;

        row.press( 'Next' ) ;
        expect( row.asked ).toEqual( [ 330 ] ) ;

        row.land() ;
        expect( row.button( 'Previous' ).props[ 'aria-disabled' ] ).toBeUndefined() ;

        row.press( 'Next' ) ;
        row.land() ;
        row.press( 'Next' ) ;
        row.land() ;

        // The end of the row : 1098 less the frame.
        expect( row.asked ).toEqual( [ 330 , 660 , 758 ] ) ;
        expect( row.button( 'Next' ).props[ 'aria-disabled' ] ).toBe( true ) ;

        row.press( 'Previous' ) ;
        expect( row.asked.at( -1 ) ).toBe( 440 ) ;
    } ) ;

    test( 'a second press goes on from where the first one leads, unless the reader took the row' , () =>
    {
        const row = open() ;

        row.press( 'Next' ) ;
        row.land( 40 ) ;
        row.press( 'Next' ) ;

        expect( row.asked ).toEqual( [ 330 , 660 ] ) ;

        row.strip().props.onPointerDown() ;
        row.land( 110 ) ;
        row.press( 'Next' ) ;

        expect( row.asked.at( -1 ) ).toBe( 440 ) ;
    } ) ;

    test( 'the Tab key brings a whole card, and a press moves nothing' , () =>
    {
        const row = open() ;

        row.focus( 2 ) ;
        row.focus( 5 , false ) ;
        expect( row.asked ).toEqual( [] ) ;

        row.focus( 3 ) ;
        expect( row.asked ).toEqual( [ 330 ] ) ;

        row.land() ;
        row.focus( 2 ) ;
        expect( row.asked ).toEqual( [ 330 , 220 ] ) ;
    } ) ;

    test.each( [ 'ltr' , 'rtl' ] )( 'after « Next », the Tab key goes on from the first card that is shown (%s)' , direction =>
    {
        globalThis.document = { activeElement : null } ;

        const row = open( { direction } ) ;

        row.key( 'Next' , { key : 'Tab' } ) ;
        expect( row.focused ).toEqual( [] ) ;

        // On its way there already.
        row.press( 'Next' ) ;
        row.key( 'Next' , { key : 'Tab' } ) ;
        expect( row.focused ).toEqual( [ 3 ] ) ;

        row.land() ;
        row.key( 'Next' , { key : 'Tab' , shiftKey : true } ) ;
        row.key( 'Next' , { key : 'Enter' } ) ;
        row.key( 'Previous' , { key : 'Tab' } ) ;
        expect( row.focused ).toEqual( [ 3 ] ) ;

        const plain = open( { direction , links : false } ) ;

        plain.press( 'Next' ) ;
        plain.key( 'Next' , { key : 'Tab' } ) ;
        expect( plain.focused ).toEqual( [] ) ;
    } ) ;

    test( 'read from right to left, it goes the other way' , () =>
    {
        const row = open( { direction : 'rtl' } ) ;

        row.press( 'Next' ) ;
        row.land() ;
        row.press( 'Next' ) ;

        expect( row.asked ).toEqual( [ -330 , -660 ] ) ;
    } ) ;

    test( 'no button when every card fits, nor with `showButtons` off' , () =>
    {
        expect( open( { count : 3 } ).button( 'Next' ) ).toBeNull() ;
        expect( open( { showButtons : false } ).button( 'Next' ) ).toBeNull() ;
        expect( open().button( 'Next' ) ).not.toBeNull() ;
    } ) ;

    test( 'its padding hides no card' , () =>
    {
        // 328 px of cards and padding, in a frame of 324.
        const exact = open( { count : 3 , width : 324 } ) ;

        expect( exact.button( 'Next' ) ).toBeNull() ;
        expect( exact.strip().props.ref.current.style.maskImage ).toBe( '' ) ;

        expect( open( { count : 3 , over : 1 , width : 324 } ).button( 'Next' ) ).not.toBeNull() ;
    } ) ;

    test( 'opens a fragment, and takes a text for a card' , () =>
    {
        const html = markup( { children : [ <p key="a">a</p> , <Fragment key="b"><p>b</p>{ null }<Fragment><p>c</p></Fragment></Fragment> , 'd' ] } ) ;

        expect( html.match( /<li/g ) ).toHaveLength( 4 ) ;

        const keys = Carousel( { children : [ 'a' , <Fragment key="b">{ 'b' }<p key="c">c</p></Fragment> , 'd' ] } ).props.cards.map( ( { key } ) => key ) ;

        expect( new Set( keys ).size ).toBe( 4 ) ;
    } ) ;
} ) ;
