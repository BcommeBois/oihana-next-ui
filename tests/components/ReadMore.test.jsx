import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Button   from '../../src/components/Button' ;
import ReadMore from '../../src/components/typography/ReadMore' ;

import { findElement , runHook } from '../support/hook' ;

import { withLocale } from '../support/locale' ;

const NAMES = [ 'document' , 'getComputedStyle' , 'ResizeObserver' ] ;

const LINE = 20 ;

describe( 'a long text cut after a few lines' , () =>
{
    let boxTop , page , frame , height , kept , resize ;

    const cutHeight = open => open ? height : Math.min( height , 4 * LINE ) ;

    /** The component, with the parts of its page. */
    const draw = props =>
    {
        const opened = tree => findElement( tree , ( { type } ) => type === Button )?.props.children === 'Show less' ;

        const hook = runHook( () =>
        {
            const tree = ReadMore( { children : 'text' , ...props } ) ;

            const box    = findElement( tree , ( { props : { onScroll } } ) => Boolean( onScroll ) ) ;
            const button = findElement( tree , ( { type } ) => type === Button ) ;

            const [ around , text ] = box.props.children ;

            const limit = around.props.children ;

            const at = top => ( { getBoundingClientRect : () => ( { top : top() - frame.scrollTop } ) } ) ;

            box.props.ref.current   = Object.assign( page.box , at( () => boxTop ) , { parentElement : frame } ) ;
            limit.props.ref.current = { getBoundingClientRect : () => ( { height : 4.5 * LINE } ) } ;
            text.props.ref.current  = { getBoundingClientRect : () => ( { height } ) } ;

            if ( button )
            {
                const open = opened( tree ) ;

                button.props.ref.current = at( () => boxTop + cutHeight( open ) ) ;
            }

            return tree ;
        } ) ;

        const find = match => findElement( hook.current , match ) ;

        return {
            box    : () => find( ( { props : { onScroll } } ) => Boolean( onScroll ) ).props ,
            button : () => find( ( { type } ) => type === Button )?.props ,
        } ;
    } ;

    beforeEach( () =>
    {
        kept   = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;
        boxTop = 100 ;
        height = 400 ;
        page   = { box : { contains : () => page.inside , scrollTop : 0 } , inside : false } ;

        const body = {} ;

        frame =
        {
            children              : [] ,
            clientHeight          : 300 ,
            clientTop             : 0 ,
            getBoundingClientRect : () => ( { top : 0 } ) ,
            parentElement         : body ,
            scrollHeight          : 2000 ,
            scrollTo              : ( { top } ) => { frame.scrollTop = top ; } ,
            scrollTop             : 0 ,
        } ;

        globalThis.document         = { body , scrollingElement : {} } ;
        globalThis.getComputedStyle = () => ( { overflowY : 'auto' } ) ;
        globalThis.ResizeObserver   = class
        {
            constructor( run ) { resize = run ; }
            disconnect() {}
            observe() {}
        } ;
    } ) ;

    afterEach( () =>
    {
        for ( const [ name , descriptor ] of kept )
        {
            descriptor ? Object.defineProperty( globalThis , name , descriptor ) : delete globalThis[ name ] ;
        }
    } ) ;

    test( 'the page of the server holds the whole text, cut, and no button yet' , () =>
    {
        const html = renderToStaticMarkup( withLocale( { components : { readMore : { more : 'Lire la suite' , named : '{0} : {1}' } } } , <ReadMore lines={ 3 } subject="Les phares">Le texte entier</ReadMore> ) ) ;

        expect( html ).toContain( 'Le texte entier' ) ;
        expect( html ).toContain( '--read-more-lines:3' ) ;
        expect( html ).toContain( 'print:max-h-none' ) ;
        expect( html ).not.toContain( '<button' ) ;

        // A long text leaves its room to the button, a short one takes no more than its own.
        expect( html ).toMatch( /max-h-\[calc\(var\(--read-more-lines\)\*1lh\+/ ) ;
    } ) ;

    test( 'whole from the start, it keeps the room of the button, that says what it is about' , () =>
    {
        const html = renderToStaticMarkup( withLocale( { components : { readMore : { less : 'Réduire' , named : '{0} : {1}' } } } , <ReadMore defaultOpen subject="Les phares">Le texte entier</ReadMore> ) ) ;

        expect( html ).toContain( 'aria-label="Réduire : Les phares"' ) ;
        expect( html ).toMatch( /<button[^>]*invisible/ ) ;

        // The style sheet takes this room away from a short text : the parts it needs are there.
        for ( const name of [ 'oihana-read-more ' , 'oihana-read-more-probe ' , 'oihana-read-more-guess ' ] )
        {
            expect( html ).toContain( name ) ;
        }
    } ) ;

    test( 'a text that is short enough has no button, until it gets longer' , () =>
    {
        height = 4 * LINE ;

        const text = draw() ;

        expect( text.button() ).toBeUndefined() ;

        height = 5 * LINE ;
        resize() ;

        expect( text.button().children ).toBe( 'Read more' ) ;
    } ) ;

    test( 'a text that is not drawn says nothing of its length' , () =>
    {
        const text = draw() ;

        height = 0 ;
        resize() ;

        expect( text.button() ).toBeDefined() ;
    } ) ;

    test( 'the button unfolds it, then folds it, and says so' , () =>
    {
        const asked = [] ;
        const text  = draw( { onOpenChange : open => asked.push( open ) } ) ;

        expect( text.box().className ).toContain( 'overflow-hidden' ) ;

        text.button().onClick() ;

        expect( text.button().children ).toBe( 'Show less' ) ;
        expect( text.box().className ).not.toContain( 'overflow-hidden' ) ;
        expect( frame.scrollTop ).toBe( 0 ) ;

        text.button().onClick() ;

        expect( text.button().children ).toBe( 'Read more' ) ;
        expect( asked ).toEqual( [ true , false ] ) ;
        expect( frame.scrollTop ).toBe( 0 ) ;
    } ) ;

    test( 'folded from under its first lines, the button stays where it was pressed' , () =>
    {
        const text = draw( { defaultOpen : true } ) ;

        frame.scrollTop = 350 ;

        text.button().onClick() ;

        // It was at 100 + 400 - 350, and the text is 320 shorter.
        expect( frame.scrollTop ).toBe( 30 ) ;
    } ) ;

    test( 'what the browser shows in the part that is cut unfolds it' , () =>
    {
        const text   = draw() ;
        const target = { scrollTop : 120 } ;

        text.box().onScroll( { currentTarget : target , target : { scrollTop : 50 } } ) ;
        expect( text.button().children ).toBe( 'Read more' ) ;

        text.box().onScroll( { currentTarget : target , target } ) ;
        expect( text.button().children ).toBe( 'Show less' ) ;
        expect( frame.scrollTop ).toBe( 120 ) ;
    } ) ;

    test( 'cut again, it starts from its first line' , () =>
    {
        const text = draw( { defaultOpen : true } ) ;

        page.box.scrollTop = 120 ;

        text.button().onClick() ;

        expect( page.box.scrollTop ).toBe( 0 ) ;
    } ) ;

    test( 'in a dialog that has nothing to scroll, the page behind does not move' , () =>
    {
        const behind = frame ;

        frame = { ...behind , parentElement : behind , scrollHeight : 300 } ;

        globalThis.getComputedStyle = element => ( { overflowY : 'auto' , position : element === behind ? 'static' : 'fixed' } ) ;

        const text   = draw() ;
        const target = { scrollTop : 120 } ;

        text.box().onScroll( { currentTarget : target , target } ) ;

        expect( text.button().children ).toBe( 'Show less' ) ;
        expect( behind.scrollTop ).toBe( 0 ) ;
        expect( frame.scrollTop ).toBe( 0 ) ;
    } ) ;

    test( 'what the reader opens in a short text is not cut' , () =>
    {
        height = LINE ;

        const text = draw() ;

        page.inside = true ;
        height      = 400 ;
        resize() ;

        expect( text.button().children ).toBe( 'Show less' ) ;
        expect( text.box().className ).not.toContain( 'overflow-hidden' ) ;
    } ) ;

    test( 'the button that has the focus does not go away' , () =>
    {
        const text = draw() ;

        text.button().onFocus() ;
        height = LINE ;
        resize() ;

        expect( text.button() ).toBeDefined() ;

        text.button().onBlur() ;

        expect( text.button() ).toBeUndefined() ;
    } ) ;

    test( 'the application may hold it' , () =>
    {
        const asked = [] ;
        const text  = draw( { onOpenChange : open => asked.push( open ) , open : false } ) ;

        text.button().onClick() ;

        expect( asked ).toEqual( [ true ] ) ;
        expect( text.button().children ).toBe( 'Read more' ) ;
    } ) ;
} ) ;
