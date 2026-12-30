import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import Button          from '../../src/components/Button' ;
import BackToTopButton from '../../src/components/buttons/BackToTopButton' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import useFarFromTop from '../../src/hooks/useFarFromTop' ;

import { findElement , runHook } from '../support/hook' ;

const NAMES = [ 'document' , 'getComputedStyle' , 'matchMedia' , 'MutationObserver' , 'ResizeObserver' , 'window' ] ;

const texts = new Map( [ [ LocaleContext , { getLocale : ( path , otherwise ) => path === 'components.buttons.backToTop' ? { label : 'Back to top' } : otherwise } ] ] ) ;

describe( 'the way back to the top' , () =>
{
    let calm , heard , kept , sizes , title ;

    /** An element that takes the focus, or refuses it as a hidden one. */
    const element = ( { hidden = false , ...rest } = {} ) =>
    {
        const attributes = new Set() ;
        const listeners  = {} ;

        const node =
        {
            addEventListener    : ( type , run ) => { listeners[ type ] = run ; } ,
            children            : [] ,
            focus               : () => { if ( !hidden ) { document.activeElement = node ; } } ,
            hasAttribute        : name => attributes.has( name ) ,
            listeners ,
            querySelector       : () => null ,
            removeAttribute     : name => attributes.delete( name ) ,
            removeEventListener : type => { delete listeners[ type ] ; } ,
            style               : { outline : '' } ,
            get tabIndex() { return -1 ; } ,
            set tabIndex( _ ) { attributes.add( 'tabindex' ) ; } ,
            ...rest ,
        } ;

        return node ;
    } ;

    /** What scrolls : 100 high, its content 1000. */
    const frameOf = ( { heading = title , ...rest } = {} ) =>
    {
        const frame = element( { asked : [] , clientHeight : 100 , querySelector : () => heading , scrollHeight : 1000 , scrollTop : 0 , ...rest } ) ;

        frame.scrollTo = options => { frame.asked.push( options ) ; } ;
        frame.go       = top => { frame.scrollTop = top ; frame.listeners.scroll() ; } ;

        return frame ;
    } ;

    beforeEach( () =>
    {
        calm  = false ;
        heard = {} ;
        kept  = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;
        sizes = [] ;
        title = element() ;

        const matchMedia = () => ( { matches : calm } ) ;

        const values =
        {
            document : { activeElement : null , body : element() , querySelector : () => null , querySelectorAll : () => [] , scrollingElement : null } ,
            getComputedStyle : ( { overflowY = 'auto' } ) => ( { overflowY } ) ,
            matchMedia ,
            MutationObserver : class { disconnect() {} observe() {} } ,
            ResizeObserver   : class { constructor( run ) { sizes.push( run ) ; } disconnect() {} observe() {} } ,
            window           : { addEventListener : ( type , run ) => { heard[ type ] = run ; } , matchMedia , removeEventListener : type => { delete heard[ type ] ; } } ,
        } ;

        for ( const [ name , value ] of Object.entries( values ) )
        {
            Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;
        }
    } ) ;

    afterEach( () => kept.forEach( ( [ name , before ] ) =>
    {
        delete globalThis[ name ] ;
        if ( before ) { Object.defineProperty( globalThis , name , before ) ; }
    } ) ) ;

    const far = options => runHook( () => useFarFromTop( options ) ) ;

    test( 'is far after one screen and a half, or the distance asked for' , () =>
    {
        const frame = frameOf() ;
        const view  = far( { scrollRef : { current : frame } } ) ;

        expect( [ view.current.isFar , view.current.isLong ] ).toEqual( [ false , true ] ) ;

        frame.go( 150 ) ;
        expect( view.current.isFar ).toBe( false ) ;

        frame.go( 151 ) ;
        expect( view.current.isFar ).toBe( true ) ;

        frame.go( 20 ) ;
        expect( view.current.isFar ).toBe( false ) ;

        const near  = frameOf() ;
        const other = far( { distance : 0.5 , scrollRef : near } ) ;

        near.go( 51 ) ;
        expect( other.current.isFar ).toBe( true ) ;
    } ) ;

    test( 'follows a content that gets shorter, then longer' , () =>
    {
        const frame = frameOf() ;
        const view  = far( { scrollRef : frame } ) ;

        frame.scrollHeight = 200 ;
        sizes.at( -1 )() ;
        expect( view.current.isLong ).toBe( false ) ;

        frame.scrollHeight = 1000 ;
        sizes.at( -1 )() ;
        expect( view.current.isLong ).toBe( true ) ;
    } ) ;

    test( 'follows what scrolls at another width' , () =>
    {
        const frame = frameOf() ;
        const page  = frameOf() ;

        let wide = false ;

        document.querySelectorAll    = () => wide ? [ frame ] : [] ;
        document.scrollingElement    = page ;
        document.addEventListener    = ( type , run ) => { page.listeners[ type ] = run ; } ;
        document.removeEventListener = type => { delete page.listeners[ type ] ; } ;

        const view = far() ;

        wide            = true ;
        frame.scrollTop = 400 ;
        heard.resize() ;
        expect( [ view.current.isFar , page.listeners.scroll ] ).toEqual( [ true , undefined ] ) ;

        frame.go( 0 ) ;
        expect( view.current.isFar ).toBe( false ) ;

        view.unmount() ;
        expect( [ heard.resize , frame.listeners.scroll ] ).toEqual( [ undefined , undefined ] ) ;
    } ) ;

    test( 'works without ResizeObserver' , () =>
    {
        delete globalThis.ResizeObserver ;
        expect( far( { scrollRef : frameOf() } ).current.isLong ).toBe( true ) ;
    } ) ;

    test( 'scrolls the frame of the application, or the page' , () =>
    {
        const frame = frameOf() ;

        document.querySelectorAll = selector => selector === '.drawer-content' ? [ frame ] : [] ;
        far().current.scrollToTop() ;
        expect( frame.asked ).toEqual( [ { behavior : 'smooth' , top : 0 } ] ) ;

        const page = frameOf() ;

        // A panel bears the class of the frame, and does not scroll.
        document.querySelectorAll = () => [ element( { overflowY : 'visible' } ) ] ;
        document.scrollingElement = page ;
        document.addEventListener = ( type , run ) => { page.listeners[ type ] = run ; } ;

        const view = far() ;

        page.go( 400 ) ;
        expect( view.current.isFar ).toBe( true ) ;

        view.current.scrollToTop() ;
        expect( page.asked ).toHaveLength( 1 ) ;
        expect( document.activeElement ).toBe( document.body ) ;
    } ) ;

    test( 'scrolls the page when the element given does not scroll' , () =>
    {
        const page = frameOf() ;

        document.scrollingElement = page ;
        document.addEventListener = () => {} ;

        far( { scrollRef : frameOf( { overflowY : 'visible' } ) } ).current.scrollToTop() ;
        expect( page.asked ).toHaveLength( 1 ) ;

        // One that hides what is too high still scrolls when it is asked.
        const hidden = frameOf( { overflowY : 'hidden' } ) ;

        far( { scrollRef : hidden } ).current.scrollToTop() ;
        expect( hidden.asked ).toHaveLength( 1 ) ;
    } ) ;

    test( 'jumps for a reader who asked for less motion' , () =>
    {
        const frame = frameOf() ;

        calm = true ;
        far( { scrollRef : frame } ).current.scrollToTop() ;
        expect( frame.asked ).toEqual( [ { behavior : 'instant' , top : 0 } ] ) ;
    } ) ;

    test( 'gives the focus to the title, and leaves no trace on it' , () =>
    {
        far( { scrollRef : frameOf() } ).current.scrollToTop() ;

        expect( document.activeElement ).toBe( title ) ;
        expect( [ title.hasAttribute( 'tabindex' ) , title.style.outline ] ).toEqual( [ true , 'none' ] ) ;

        title.listeners.blur() ;
        expect( [ title.hasAttribute( 'tabindex' ) , title.style.outline ] ).toEqual( [ false , '' ] ) ;
    } ) ;

    test( 'gives the focus to what is asked, or to the frame when its title is hidden' , () =>
    {
        // Written `onClick={ scrollToTop }`, it receives the event.
        far( { scrollRef : frameOf() } ).current.scrollToTop( { type : 'click' } ) ;
        expect( document.activeElement ).toBe( title ) ;

        const search = element( { tabIndex : 0 } ) ;

        far( { scrollRef : frameOf() } ).current.scrollToTop( { current : search } ) ;
        expect( document.activeElement ).toBe( search ) ;
        expect( search.style.outline ).toBe( '' ) ;

        const refusing = element( { hidden : true } ) ;
        const frame    = frameOf( { heading : refusing } ) ;

        far( { scrollRef : frame } ).current.scrollToTop() ;
        expect( document.activeElement ).toBe( frame ) ;
        expect( [ refusing.hasAttribute( 'tabindex' ) , refusing.style.outline ] ).toEqual( [ false , '' ] ) ;
    } ) ;

    describe( 'its button' , () =>
    {
        const draw = ( frame , props ) => runHook( () => BackToTopButton( { scrollRef : frame , ...props } ) , texts ) ;

        const buttonOf = view => findElement( view.current , ( { type } ) => type === Button ).props ;

        test( 'is out of reach near the top, and absent from a short page' , () =>
        {
            const frame = frameOf() ;
            const view  = draw( frame , { className : 'sticky' } ) ;

            expect( view.current.props.inert ).toBe( true ) ;
            expect( view.current.props.className ).toContain( 'sticky' ) ;

            frame.go( 500 ) ;
            expect( view.current.props.inert ).toBe( false ) ;

            expect( draw( frameOf( { scrollHeight : 120 } ) ).current ).toBeNull() ;
        } ) ;

        test( 'stays while it has the focus' , () =>
        {
            const frame = frameOf() ;
            const view  = draw( frame ) ;
            const node  = {} ;

            frame.go( 500 ) ;
            view.current.props.onFocus() ;
            frame.go( 0 ) ;
            frame.scrollHeight = 100 ;
            sizes.at( -1 )() ;
            expect( view.current.props.inert ).toBe( false ) ;

            // The window loses the focus, not the button.
            document.activeElement = node ;
            view.current.props.onBlur( { target : node } ) ;
            expect( view.current.props.inert ).toBe( false ) ;

            document.activeElement = null ;
            view.current.props.onBlur( { target : node } ) ;
            expect( view.current ).toBeNull() ;
        } ) ;

        test( 'has a name, with or without its text' , () =>
        {
            const shown = buttonOf( draw( frameOf() ) ) ;

            expect( [ shown.children , shown.title ] ).toEqual( [ 'Back to top' , undefined ] ) ;

            const plain = runHook( () => BackToTopButton( { scrollRef : frameOf() } ) ) ;

            expect( buttonOf( plain ).children ).toBe( 'Back to top' ) ;

            const alone = buttonOf( draw( frameOf() , { label : 'Up' , showLabel : false } ) ) ;

            expect( [ alone.children , alone.title , alone.tooltip , alone.shape ] ).toEqual( [ null , 'Up' , 'Up' , 'circle' ] ) ;
        } ) ;

        test( 'calls `onClick`, then goes to the top' , () =>
        {
            const frame = frameOf() ;
            const asked = [] ;

            buttonOf( draw( frame , { onClick : () => asked.push( frame.asked.length ) } ) ).onClick( {} ) ;

            expect( asked ).toEqual( [ 0 ] ) ;
            expect( frame.asked ).toHaveLength( 1 ) ;
        } ) ;
    } ) ;
} ) ;
