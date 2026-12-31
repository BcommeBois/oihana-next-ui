import '../support/react' ;

import { afterEach , beforeEach , describe , expect , mock , test } from 'bun:test' ;

import PageOutline  from '../../src/components/menus/PageOutline' ;
import readHeadings from '../../src/helpers/scroll/readHeadings' ;
import useSections  from '../../src/hooks/useSections' ;

import * as VISITS from '../../src/helpers/routes/readVisit' ;

import { findElement , runHook as run } from '../support/hook' ;
import { install , makeFrame , makePart , settle } from '../support/scroller' ;

let visit = 'new' ;

mock.module( '../../src/helpers/routes/readVisit' , () => ( { ...VISITS , default : () => visit } ) ) ;

describe( 'the parts of a page' , () =>
{
    let frame , host , views ;

    /** Closed after each test : a page that arrives is waited for. */
    const runHook = hook =>
    {
        const view = run( hook ) ;

        views.push( view ) ;

        return view ;
    } ;

    /** Parts at these places of the content. */
    const put = places => Object.entries( places ).forEach( ( [ id , at ] ) => { host.parts.set( id , makePart( frame , id , at ) ) ; } ) ;

    beforeEach( () =>
    {
        host  = install() ;
        views = [] ;
        frame = makeFrame() ;
        put( { a : 40 , b : 300 , c : 940 , d : 960 } ) ;
    } ) ;

    afterEach( () =>
    {
        for ( const view of views ) { view.unmount() ; }
        host.restore() ;
        visit = 'new' ;
    } ) ;

    const IDS = [ 'a' , 'b' , 'c' , 'd' ] ;

    const sections = options => runHook( () => useSections( IDS , { scrollRef : frame , ...options } ) ) ;

    describe( 'the one being read' , () =>
    {
        test( 'is the last whose start has reached the top, and the last of all at the end' , () =>
        {
            const view = sections() ;

            expect( view.current.current ).toBeNull() ;

            const read = [ 37 , 38 , 200 , 300 , 899 , 900 , 10 ].map( top =>
            {
                frame.go( top ) ;
                return view.current.current ;
            } ) ;

            expect( read ).toEqual( [ null , 'a' , 'a' , 'b' , 'd' , 'd' , null ] ) ;
        } ) ;

        test( 'is read under the bar that stays at the top' , () =>
        {
            const css = { position : 'sticky' , top : '0px' } ;

            frame.children = [ { css , getBoundingClientRect : () => ( { height : 30 } ) } , { css , getBoundingClientRect : () => ( { height : 90 } ) } ] ;

            const view = sections() ;

            frame.go( 270 ) ;
            expect( view.current.current ).toBe( 'b' ) ;

            const flat = sections( { offset : 0 } ) ;

            expect( flat.current.current ).toBe( 'a' ) ;
        } ) ;

        test( 'follows a content that changes, and passes over what is not there' , () =>
        {
            const view = sections() ;

            frame.go( 320 ) ;
            host.parts.delete( 'b' ) ;
            host.sizes.values().next().value( [] ) ;
            expect( view.current.current ).toBe( 'a' ) ;

            host.parts.get( 'a' ).hidden = true ;
            frame.go( 330 ) ;
            expect( view.current.current ).toBeNull() ;
        } ) ;
    } ) ;

    describe( 'going to one' , () =>
    {
        test( 'scrolls there, under the room asked for, and gives it the focus' , () =>
        {
            const view = sections( { gap : 16 } ) ;

            expect( view.current.goTo( 'b' ) ).toBe( true ) ;
            expect( frame.asked ).toEqual( [ { behavior : 'smooth' , top : 284 } ] ) ;
            expect( document.activeElement ).toBe( host.parts.get( 'b' ) ) ;

            host.parts.get( 'a' ).css = { scrollMarginTop : '24px' } ;
            view.current.goTo( 'a' , { focus : false , instant : true } ) ;
            expect( frame.asked.at( -1 ) ).toEqual( { behavior : 'instant' , top : 16 } ) ;

            frame.css = { scrollPaddingTop : '10px' } ;
            view.current.goTo( 'a' , { focus : false , instant : true } ) ;
            expect( frame.asked.at( -1 ).top ).toBe( 6 ) ;
            expect( document.activeElement ).toBe( host.parts.get( 'b' ) ) ;
        } ) ;

        test( 'jumps for a reader who asked for less motion' , () =>
        {
            host.calm = true ;
            sections().current.goTo( 'b' ) ;
            expect( frame.asked[ 0 ].behavior ).toBe( 'instant' ) ;
        } ) ;

        test( 'counts the padding of the frame, a percentage too' , () =>
        {
            frame.css = { scrollPaddingTop : '20%' } ;
            sections().current.goTo( 'b' ) ;
            expect( frame.asked.at( -1 ).top ).toBe( 280 ) ;
        } ) ;

        test( 'opens the closed blocks around it' , () =>
        {
            const outer = { closest : () => null , open : false } ;
            const inner = { closest : () => ( outer.open ? null : outer ) , open : false } ;

            host.parts.get( 'b' ).block = inner ;
            expect( sections().current.goTo( 'b' ) ).toBe( true ) ;
            expect( [ inner.open , outer.open , frame.asked.length ] ).toEqual( [ true , true , 1 ] ) ;
        } ) ;

        test( 'says that a part is not there' , () =>
        {
            expect( sections().current.goTo( 'z' ) ).toBe( false ) ;
            expect( frame.asked ).toEqual( [] ) ;
        } ) ;

        test( 'keeps a short part at the end, until the reader scrolls' , async () =>
        {
            const view = sections() ;

            view.current.goTo( 'c' ) ;
            expect( frame.scrollTop ).toBe( 900 ) ;

            await settle() ;
            host.sizes.values().next().value( [] ) ;
            expect( view.current.current ).toBe( 'c' ) ;

            frame.go( 899 ) ;
            expect( view.current.current ).toBe( 'd' ) ;
        } ) ;

        test( 'forgets it when the reader scrolls on the way' , async () =>
        {
            const view = sections() ;

            view.current.goTo( 'c' ) ;
            frame.go( 320 ) ;
            expect( view.current.current ).toBe( 'c' ) ;

            await settle() ;
            expect( view.current.current ).toBe( 'b' ) ;
        } ) ;

        test( 'forgets it when it leaves the page' , () =>
        {
            const view = sections() ;

            view.current.goTo( 'b' ) ;
            host.parts.delete( 'b' ) ;
            host.sizes.values().next().value( [] ) ;
            expect( view.current.current ).toBe( 'a' ) ;
        } ) ;

        test( 'stops with the page' , async () =>
        {
            const view = sections() ;

            view.current.goTo( 'c' ) ;
            view.unmount() ;
            frame.go( 0 ) ;

            await settle() ;
            expect( view.current.current ).toBe( 'c' ) ;
        } ) ;
    } ) ;

    describe( 'the titles of a content' , () =>
    {
        const title = ( tagName , textContent , id = '' , layer = null ) => ( { closest : () => layer , id , tagName , textContent } ) ;

        test( 'are read in order, and named when they are not' , () =>
        {
            const asked = [] ;

            const all = [ title( 'H2' , ' Usage ' , 'usage' ) , title( 'H3' , 'Éviter les pièges' ) , title( 'H2' , '  ' ) , title( 'H2' , 'a' ) , title( 'H2' , '★' ) ] ;

            const found = readHeadings( { querySelectorAll : selector => { asked.push( selector ) ; return all ; } } , [ 2 , 3 ] ) ;

            expect( asked ).toEqual( [ 'h2,h3' ] ) ;
            expect( found ).toEqual
            ( [
                { id : 'usage' , label : 'Usage' , level : 2 } ,
                { id : 'éviter-les-pièges' , label : 'Éviter les pièges' , level : 3 } ,
                { id : 'a-1' , label : 'a' , level : 2 } ,
                { id : 'title-4' , label : '★' , level : 2 } ,
            ] ) ;
        } ) ;

        test( 'are not those of a dialog, unless it holds the content' , () =>
        {
            const dialog = { contains : content => content.inside === true } ;

            const querySelectorAll = () => [ title( 'H2' , 'Usage' , 'usage' ) , title( 'H3' , 'Delete?' , 'delete' , dialog ) ] ;

            expect( readHeadings( { querySelectorAll } , [ 2 , 3 ] ).map( ( { id } ) => id ) ).toEqual( [ 'usage' ] ) ;
            expect( readHeadings( { inside : true , querySelectorAll } , [ 2 , 3 ] ) ).toHaveLength( 2 ) ;
        } ) ;
    } ) ;

    describe( 'their outline' , () =>
    {
        const ITEMS = [ { id : 'a' , label : 'A' , level : 2 } , { id : 'b' , label : 'B' , level : 3 } , { id : 'c' , label : 'C' , level : 2 } ] ;

        const draw = props => runHook( () => PageOutline( { items : ITEMS , scrollRef : frame , ...props } ) ) ;

        const linkOf = ( view , id ) => findElement( view.current , ( { props , type } ) => type === 'a' && props.href === `#${ id }` )?.props ;

        const click = ( props , rest ) =>
        {
            let kept = true ;

            props.onClick( { button : 0 , preventDefault : () => { kept = false ; } , ...rest } ) ;

            return kept ;
        } ;

        test( 'marks the part being read, and puts a title under its own' , () =>
        {
            const view = draw() ;

            frame.go( 300 ) ;
            expect( [ 'a' , 'b' , 'c' ].map( id => linkOf( view , id )[ 'aria-current' ] ) ).toEqual( [ undefined , 'location' , undefined ] ) ;

            const list = findElement( view.current , ( { type } ) => type === 'ul' ).props.children ;

            expect( list.map( ( { key } ) => key ) ).toEqual( [ 'a' , 'c' ] ) ;
            expect( view.current.props[ 'aria-label' ] ).toBe( 'On this page' ) ;
        } ) ;

        test( 'goes to a title, and writes it in the address in place' , () =>
        {
            const view = draw() ;

            expect( click( linkOf( view , 'b' ) ) ).toBe( false ) ;
            expect( [ frame.asked.at( -1 ).top , host.written ] ).toEqual( [ 284 , [ '#b' ] ] ) ;
        } ) ;

        test( 'leaves a click with a key to the browser' , () =>
        {
            expect( click( linkOf( draw() , 'b' ) , { metaKey : true } ) ).toBe( true ) ;
            expect( [ frame.asked , host.written ] ).toEqual( [ [] , [] ] ) ;
        } ) ;

        test( 'leaves a title that is hidden to the browser' , () =>
        {
            const view = draw() ;

            host.parts.get( 'b' ).hidden = true ;
            expect( click( linkOf( view , 'b' ) ) ).toBe( true ) ;
            expect( [ frame.asked , host.written ] ).toEqual( [ [] , [] ] ) ;
        } ) ;

        describe( 'with a reader who may have a place already' , () =>
        {
            const GO = { behavior : 'instant' , top : 284 } ;

            /** What a page opened on `b`, 300 down, is asked when the reader is there. */
            const askedAt = ( scrollTop , kind , { isPage = true , late = false , offset } = {} ) =>
            {
                host.location.hash = '#b' ;

                document.addEventListener    = () => {} ;
                document.body                = { children : [] } ;
                document.removeEventListener = () => {} ;
                document.scrollingElement    = isPage ? frame : null ;

                frame.asked     = [] ;
                frame.place     = 0 ;
                frame.scrollTop = scrollTop ;
                visit           = kind ;

                let items = late ? ITEMS.slice( 0 , 1 ) : ITEMS ;

                const part = host.parts.get( 'b' ) ;

                if ( late ) { host.parts.delete( 'b' ) ; }

                const view = draw( { get items() { return items ; } , offset } ) ;

                items = ITEMS ;
                host.parts.set( 'b' , part ) ;
                view.render() ;

                return frame.asked ;
            } ;

            test( 'leaves them there once they have used the page' , () =>
            {
                expect( [ askedAt( 700 , 'begun' ) , askedAt( 0 , 'begun' ) , askedAt( 700 , 'begun' , { isPage : false } ) ] ).toEqual( [ [] , [] , [] ] ) ;
            } ) ;

            test( 'leaves them where the browser has put them back' , () =>
            {
                expect( [ askedAt( 700 , 'reloaded' ) , askedAt( 0 , 'reloaded' ) , askedAt( 700 , 'returned' ) , askedAt( 700 , 'loaded' ) ] ).toEqual( [ [] , [] , [] , [] ] ) ;
            } ) ;

            test( 'waits for a page that scrolls to the title by itself' , async () =>
            {
                expect( askedAt( 120 , 'loaded' ) ).toEqual( [] ) ;

                frame.scrollTop = 300 ;
                await settle() ;
                expect( frame.asked ).toEqual( [ GO ] ) ;
            } ) ;

            test( 'waits for a slow page, that stops on its way' , async () =>
            {
                expect( askedAt( 120 , 'loaded' ) ).toEqual( [] ) ;
                await settle( 250 ) ;

                frame.scrollTop = 300 ;
                await settle() ;
                expect( frame.asked ).toEqual( [ GO ] ) ;
            } ) ;

            test( 'judges once the place of a page that does not move' , async () =>
            {
                expect( askedAt( 700 , 'loaded' ) ).toEqual( [] ) ;
                await settle( 650 ) ;

                // They have gone to the title since.
                frame.scrollTop = 300 ;
                await settle() ;
                expect( frame.asked ).toEqual( [] ) ;
            } ) ;

            test( 'goes to a title that came too late for the browser' , () =>
            {
                expect( [ askedAt( 0 , 'reloaded' , { late : true } ) , askedAt( 0 , 'returned' ) , askedAt( 0 , 'loaded' ) ] ).toEqual( [ [ GO ] , [ GO ] , [ GO ] ] ) ;
            } ) ;

            test( 'goes there from the place of another page' , () =>
            {
                expect( [ askedAt( 700 , 'new' ) , askedAt( 700 , 'returned' , { isPage : false } ) ] ).toEqual( [ [ GO ] , [ GO ] ] ) ;
            } ) ;

            test( 'gives its room to a title the browser has put at the top' , () =>
            {
                expect( [ askedAt( 300 , 'returned' ) , askedAt( 300 , 'loaded' ) ] ).toEqual( [ [ GO ] , [ GO ] ] ) ;
            } ) ;

            test( 'gives its offset to a title that `useResetScroll` has put in its place' , () =>
            {
                expect( [ 'loaded' , 'reloaded' ].map( kind => askedAt( 284 , kind , { isPage : false , offset : 60 } ).map( ( { top } ) => top ) ) ).toEqual( [ [ 224 ] , [ 224 ] ] ) ;
            } ) ;
        } ) ;

        test( 'opens on the title of the address, once' , () =>
        {
            host.location.hash = '#b' ;

            const view = draw() ;

            expect( frame.asked ).toEqual( [ { behavior : 'instant' , top : 284 } ] ) ;
            expect( document.activeElement ).toBeNull() ;

            frame.go( 0 ) ;
            expect( view.current ).not.toBeNull() ;
            expect( frame.asked ).toHaveLength( 1 ) ;
        } ) ;

        describe( 'when the title of the address comes later' , () =>
        {
            const come = () =>
            {
                const all = [ { closest : () => null , id : 'a' , tagName : 'H2' , textContent : 'A' } , { closest : () => null , id : 'c' , tagName : 'H2' , textContent : 'C' } ] ;

                host.location.hash = '#b' ;

                draw( { contentRef : { querySelectorAll : () => all } , items : undefined } ) ;

                return () =>
                {
                    all.splice( 1 , 0 , { closest : () => null , id : 'b' , tagName : 'H2' , textContent : 'B' } ) ;
                    [ ...host.changes ].forEach( change => { change() ; } ) ;
                } ;
            } ;

            test( 'goes there' , () =>
            {
                come()() ;
                expect( frame.asked ).toEqual( [ { behavior : 'instant' , top : 284 } ] ) ;
            } ) ;

            test( 'stays where the reader is, once they have begun' , () =>
            {
                const arrive = come() ;

                host.heard.wheel() ;
                arrive() ;
                expect( frame.asked ).toEqual( [] ) ;
            } ) ;
        } ) ;

        test( 'reads an address that is badly written' , () =>
        {
            host.location.hash = '#%E9' ;
            expect( () => draw() ).not.toThrow() ;
        } ) ;

        test( 'is folded below a width, never, or always' , () =>
        {
            const parts = props => [ 'details' , 'p' ].map( type => findElement( draw( props ).current , element => element.type === type ) !== null ) ;

            expect( parts() ).toEqual( [ true , true ] ) ;
            expect( parts( { compactBelow : false } ) ).toEqual( [ false , true ] ) ;
            expect( parts( { compactBelow : true } ) ).toEqual( [ true , false ] ) ;
        } ) ;

        test( 'is not there with less than two titles' , () =>
        {
            expect( draw( { items : ITEMS.slice( 0 , 1 ) } ).current ).toBeNull() ;
        } ) ;

        test( 'reads the titles of the page, and follows them' , () =>
        {
            const all     = [ { closest : () => null , id : 'a' , tagName : 'H2' , textContent : 'A' } ] ;
            const content = { querySelectorAll : () => all } ;

            document.querySelector = selector => selector === 'main' ? content : null ;

            const view = draw( { items : undefined } ) ;

            expect( view.current ).toBeNull() ;

            all.push( { closest : () => null , id : 'b' , tagName : 'H2' , textContent : 'B' } ) ;
            [ ...host.changes ].forEach( change => { change() ; } ) ;
            expect( linkOf( view , 'b' ).children ).toBe( 'B' ) ;
        } ) ;
    } ) ;
} ) ;
