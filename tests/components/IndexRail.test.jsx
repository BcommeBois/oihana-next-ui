import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import IndexRail , { DOT , LEFT , LINE } from '../../src/components/lists/IndexRail' ;

import { findElement , runHook } from '../support/hook' ;
import { install , makeFrame , makePart } from '../support/scroller' ;

const rest = time => new Promise( resolve => { setTimeout( resolve , time ) ; } ) ;

describe( 'IndexRail' , () =>
{
    let frame , host , views ;

    const add = ( id , at ) => { host.parts.set( id , makePart( frame , id , at ) ) ; } ;

    const ITEMS = [ { id : 'a' , label : 'A' } , { disabled : true , id : 'b' , label : 'B' } , { id : 'c' , label : 'C' } , { hint : 'The D' , id : 'd' , label : 'D' } ] ;

    beforeEach( () =>
    {
        host  = install() ;
        views = [] ;
        frame = makeFrame( { scrollHeight : 5000 } ) ;
        add( 'a' , 0 ) ;
        add( 'c' , 500 ) ;
        add( 'd' , 900 ) ;
    } ) ;

    // Closed after each test : a page that arrives is waited for.
    afterEach( () =>
    {
        for ( const view of views ) { view.unmount() ; }
        host.restore() ;
    } ) ;

    /** Drawn with a column 80 high, 20 for each mark. */
    const draw = props =>
    {
        const view = runHook( () => IndexRail( { items : ITEMS , scrollRef : frame , ...props } ) ) ;

        views.push( view ) ;

        const column = findElement( view.current , ( { props : { ref } } ) => ref !== undefined ) ;

        if ( column )
        {
            column.props.ref( { clientHeight : 80 , getBoundingClientRect : () => ( { height : 80 , top : 0 } ) } ) ;
        }

        return view ;
    } ;

    const at = view => view.current.props[ 'aria-valuetext' ] ;

    const point = ( view , name , clientY , event ) => view.current.props[ `onPointer${ name }` ]( { button : 0 , buttons : 1 , clientY , currentTarget : {} , isPrimary : true , pointerType : 'mouse' , ...event } ) ;

    const press = ( view , key , event ) =>
    {
        let kept = true ;

        view.current.props.onKeyDown( { key , preventDefault : () => { kept = false ; } , ...event } ) ;

        return kept ;
    } ;

    const bubbles = view =>
    {
        const found = [] ;

        findElement( view.current , ( { props : { children , className } } ) =>
        {
            if ( className?.includes( 'bg-neutral' ) && !className.includes( 'hidden' ) ) { found.push( children ) ; }
            return false ;
        } ) ;

        return found ;
    } ;

    test( 'follows the list' , () =>
    {
        const view = draw() ;

        expect( [ at( view ) , view.current.props[ 'aria-valuenow' ] , view.current.props[ 'aria-valuemax' ] ] ).toEqual( [ 'A' , 1 , 4 ] ) ;

        frame.go( 950 ) ;
        expect( [ at( view ) , view.current.props[ 'aria-valuenow' ] ] ).toEqual( [ 'The D' , 4 ] ) ;
    } ) ;

    test( 'passes over a group that is drawn with nothing in it' , () =>
    {
        add( 'b' , 450 ) ;

        const view = draw() ;

        frame.go( 460 ) ;
        expect( at( view ) ).toBe( 'A' ) ;
        frame.go( 0 ) ;
        frame.go( 520 ) ;
        expect( at( view ) ).toBe( 'C' ) ;
    } ) ;

    test( 'is not there with nothing to go to' , () =>
    {
        expect( draw( { items : [] } ).current ).toBeNull() ;
        expect( draw( { items : [ { disabled : true , id : 'a' , label : 'A' } ] } ).current ).toBeNull() ;
    } ) ;

    describe( 'with a pointer' , () =>
    {
        test( 'goes to the mark that is pressed, then to those that are crossed' , () =>
        {
            const view = draw() ;

            point( view , 'Down' , 45 ) ;
            expect( [ frame.scrollTop , bubbles( view ) ] ).toEqual( [ 500 , [ 'C' ] ] ) ;

            point( view , 'Move' , 300 ) ;
            expect( [ frame.scrollTop , bubbles( view ) ] ).toEqual( [ 900 , [ 'The D' ] ] ) ;

            point( view , 'Up' , 300 , { buttons : 0 } ) ;
            expect( [ at( view ) , bubbles( view ) ] ).toEqual( [ 'The D' , [] ] ) ;
            expect( frame.asked.every( ( { behavior } ) => behavior === 'instant' ) ).toBe( true ) ;
        } ) ;

        test( 'takes the nearest mark that has something' , () =>
        {
            const view = draw() ;

            point( view , 'Down' , 30 ) ;
            expect( at( view ) ).toBe( 'C' ) ;
        } ) ;

        test( 'leaves another button, a second finger, and a press that was lost' , () =>
        {
            const view = draw() ;

            point( view , 'Down' , 70 , { button : 2 } ) ;
            point( view , 'Down' , 70 , { ctrlKey : true } ) ;
            point( view , 'Down' , 70 , { isPrimary : false } ) ;
            expect( frame.asked ).toEqual( [] ) ;

            point( view , 'Down' , 45 ) ;
            point( view , 'Move' , 70 , { buttons : 0 } ) ;
            expect( [ bubbles( view ) , frame.scrollTop ] ).toEqual( [ [] , 500 ] ) ;
        } ) ;

        test( 'is not taken by a second finger' , () =>
        {
            const view = draw() ;

            point( view , 'Down' , 45 , { pointerType : 'touch' } ) ;
            point( view , 'Move' , 70 , { isPrimary : false , pointerType : 'touch' } ) ;
            view.current.props.onLostPointerCapture( { isPrimary : false } ) ;
            view.current.props.onPointerCancel( { isPrimary : false } ) ;
            expect( [ frame.scrollTop , bubbles( view ) ] ).toEqual( [ 500 , [ 'C' ] ] ) ;

            view.current.props.onLostPointerCapture( { isPrimary : true } ) ;
            expect( bubbles( view ) ).toEqual( [] ) ;
        } ) ;

        test( 'survives a list that gets shorter under the finger' , () =>
        {
            let items = ITEMS ;

            const view = draw( { get items() { return items ; } } ) ;

            point( view , 'Down' , 70 ) ;
            items = ITEMS.slice( 0 , 1 ) ;
            point( view , 'Move' , 45 ) ;
            expect( at( view ) ).toBe( 'A' ) ;
        } ) ;

        test( 'says what the mouse passes over, when it is not written' , () =>
        {
            const view = draw() ;

            point( view , 'Move' , 70 , { buttons : 0 } ) ;
            expect( bubbles( view ) ).toEqual( [ 'The D' ] ) ;

            point( view , 'Move' , 45 , { buttons : 0 } ) ;
            expect( bubbles( view ) ).toEqual( [] ) ;

            point( view , 'Move' , 70 , { buttons : 0 , pointerType : 'pen' } ) ;
            expect( bubbles( view ) ).toEqual( [] ) ;
        } ) ;
    } ) ;

    describe( 'with the keyboard' , () =>
    {
        test( 'goes from a mark to the next, past those with nothing' , () =>
        {
            const view = draw() ;

            const read = [ 'ArrowDown' , 'ArrowDown' , 'ArrowDown' , 'ArrowUp' , 'Home' , 'End' ].map( key =>
            {
                press( view , key ) ;
                return at( view ) ;
            } ) ;

            expect( read ).toEqual( [ 'C' , 'The D' , 'The D' , 'C' , 'A' , 'The D' ] ) ;
            expect( document.activeElement ).toBeNull() ;
        } ) ;

        test( 'goes to a letter, one after the other when several start with it' , () =>
        {
            const items = [ { id : 'a' , label : 'Mars' } , { id : 'c' , label : 'Été' } , { id : 'd' , label : 'mai' } ] ;
            const view  = draw( { items } ) ;

            const read = [ 'm' , 'M' , 'e' , 'z' ].map( key =>
            {
                press( view , key ) ;
                return at( view ) ;
            } ) ;

            expect( read ).toEqual( [ 'mai' , 'Mars' , 'Été' , 'Été' ] ) ;
        } ) ;

        test( 'goes on in the list with Enter' , () =>
        {
            const view = draw() ;

            press( view , 'End' ) ;
            press( view , 'Enter' ) ;
            expect( document.activeElement ).toBe( host.parts.get( 'd' ) ) ;
        } ) ;

        test( 'leaves the other keys to the browser' , () =>
        {
            const view = draw() ;

            expect( [ 'Tab' , ' ' , 'Escape' ].map( key => press( view , key ) ) ).toEqual( [ true , true , true ] ) ;
            expect( press( view , 'c' , { metaKey : true } ) ).toBe( true ) ;
            // Not a letter of the rail, and one that folds to nothing.
            expect( [ '?' , 'z' , '^' ].map( key => press( view , key ) ) ).toEqual( [ true , true , true ] ) ;
            expect( [ at( view ) , press( view , 'c' ) ] ).toEqual( [ 'A' , false ] ) ;
        } ) ;
    } ) ;

    describe( 'with a list that comes in pieces' , () =>
    {
        beforeEach( () => { host.parts.delete( 'd' ) ; } ) ;

        const come = () => { for ( const run of [ ...host.changes ] ) { run() ; } } ;

        test( 'asks for a part once the finger is lifted, and goes there as it comes' , () =>
        {
            const asked = [] ;
            const view  = draw( { onJump : mark => { asked.push( mark.id ) ; } } ) ;

            point( view , 'Down' , 45 ) ;
            point( view , 'Move' , 70 ) ;
            expect( [ asked , frame.scrollTop ] ).toEqual( [ [] , 500 ] ) ;

            point( view , 'Up' , 70 ) ;
            expect( [ asked , at( view ) , view.current.props[ 'aria-busy' ] ] ).toEqual( [ [ 'd' ] , 'The D' , true ] ) ;

            add( 'd' , 900 ) ;
            come() ;
            expect( [ frame.scrollTop , at( view ) , view.current.props[ 'aria-busy' ] ] ).toEqual( [ 900 , 'The D' , undefined ] ) ;
        } ) ;

        test( 'waits for the keys to rest' , async () =>
        {
            const items = [ ...ITEMS , { id : 'e' , label : 'E' } ] ;
            const asked = [] ;
            const view  = draw( { items , onJump : mark => { asked.push( mark.id ) ; } } ) ;

            [ 'ArrowDown' , 'ArrowDown' , 'ArrowDown' ].forEach( key => { press( view , key ) ; } ) ;
            expect( [ at( view ) , asked ] ).toEqual( [ 'E' , [] ] ) ;

            await rest( 330 ) ;
            expect( asked ).toEqual( [ 'e' ] ) ;
        } ) ;

        test( 'gives up when the reader scrolls, or when it fails' , async () =>
        {
            const view = draw( { onJump : () => {} } ) ;

            point( view , 'Down' , 70 ) ;
            point( view , 'Up' , 70 ) ;
            frame.fire( 'wheel' ) ;
            expect( [ at( view ) , view.current.props[ 'aria-busy' ] ] ).toEqual( [ 'A' , undefined ] ) ;

            const failed = draw( { onJump : () => Promise.reject( new Error( 'offline' ) ) } ) ;

            point( failed , 'Down' , 70 ) ;
            point( failed , 'Up' , 70 ) ;
            expect( at( failed ) ).toBe( 'The D' ) ;

            await rest( 0 ) ;
            expect( at( failed ) ).toBe( 'A' ) ;
        } ) ;

        test( 'gives up when the reader uses the list, not the rail' , () =>
        {
            for ( const type of [ 'keydown' , 'pointerdown' , 'touchmove' ] )
            {
                const view = draw( { onJump : () => {} } ) ;

                point( view , 'Down' , 70 ) ;
                point( view , 'Up' , 70 ) ;
                frame.fire( type ) ;
                expect( [ type , at( view ) ] ).toEqual( [ type , 'A' ] ) ;
            }
        } ) ;

        test( 'goes to a part that came before it was looked for' , () =>
        {
            const view = draw( { onJump : () => {} } ) ;

            host.changes.add = run => { add( 'd' , 900 ) ; return Set.prototype.add.call( host.changes , run ) ; } ;

            point( view , 'Down' , 70 ) ;
            point( view , 'Up' , 70 ) ;
            expect( [ frame.scrollTop , view.current.props[ 'aria-busy' ] ] ).toEqual( [ 900 , undefined ] ) ;
        } ) ;

        test( 'goes on waiting when an older request fails' , async () =>
        {
            const fails = [] ;
            const view  = draw( { onJump : () => new Promise( ( _ , reject ) => { fails.push( reject ) ; } ) } ) ;

            for ( let time = 0 ; time < 2 ; time++ )
            {
                point( view , 'Down' , 70 ) ;
                point( view , 'Up' , 70 ) ;
            }

            fails[ 0 ]( new Error( 'late' ) ) ;
            await rest( 0 ) ;
            expect( at( view ) ).toBe( 'The D' ) ;

            fails[ 1 ]( new Error( 'offline' ) ) ;
            await rest( 0 ) ;
            expect( at( view ) ).toBe( 'A' ) ;
        } ) ;

        test( 'passes over it without `onJump`' , () =>
        {
            const view = draw( { items : [ ...ITEMS , { id : 'e' , label : 'E' } ] } ) ;

            add( 'e' , 1500 ) ;
            press( view , 'c' ) ;
            press( view , 'ArrowDown' ) ;
            expect( at( view ) ).toBe( 'E' ) ;
        } ) ;
    } ) ;

    describe( 'its marks' , () =>
    {
        const written = view =>
        {
            const found = [] ;

            findElement( view.current , ( { props : { children , className } } ) =>
            {
                if ( className?.includes( 'leading-none' ) && !className.includes( 'invisible' ) ) { found.push( children ) ; }
                return false ;
            } ) ;

            return found.join( '' ) ;
        } ;

        test( 'are all written when they fit, and one out of several when they do not' , () =>
        {
            const items = [ ...'ABCDEFGHIJ' ].map( label => ( { id : label , label } ) ) ;
            const view  = draw( { items } ) ;

            expect( written( view ) ).toBe( 'ABCDEFGHIJ' ) ;

            for ( const run of [ ...host.sizes ] ) { run( [] ) ; }
            expect( written( view ) ).toBe( 'ACEGJ' ) ;
        } ) ;

        const LETTERS = [ ...'ABCDEFGHIJ' ].map( label => ( { id : label , label } ) ) ;

        /** Ten letters where five fit. */
        const drawTight = props =>
        {
            const view = draw( { items : LETTERS , ...props } ) ;

            for ( const run of [ ...host.sizes ] ) { run( [] ) ; }

            return view ;
        } ;

        const count = ( view , name ) =>
        {
            let found = 0 ;

            findElement( view.current , ( { props : { className } } ) =>
            {
                if ( className?.split( ' ' ).includes( name ) ) { found++ ; }
                return false ;
            } ) ;

            return found ;
        } ;

        const styleOf = ( view , text ) => findElement( view.current , ( { props : { children , className } } ) => className?.includes( 'leading-none' ) && children === text ).props.style ;

        test( 'write the one that is reached, without those it covers' , () =>
        {
            for ( const { id } of LETTERS ) { add( id , LETTERS.findIndex( item => item.id === id ) * 100 ) ; }

            const view = drawTight() ;

            point( view , 'Down' , 28 ) ;
            expect( [ at( view ) , written( view ) ] ).toEqual( [ 'D' , 'ADGJ' ] ) ;
        } ) ;

        test( 'leave an empty place, or a dot, or a line' , () =>
        {
            const places = props => { const view = drawTight( props ) ; return [ count( view , 'size-1' ) , count( view , 'h-px' ) ] ; } ;

            // Five are not written, and the first of them is covered.
            expect( [ places() , places( { separator : DOT } ) , places( { separator : LINE } ) , places( { separator : DOT , ticks : true } ) ] ).toEqual( [ [ 0 , 0 ] , [ 4 , 0 ] , [ 0 , 4 ] , [ 0 , 0 ] ] ) ;
        } ) ;

        test( 'take a colour, `primary` when it is unknown' , () =>
        {
            expect( [ count( draw() , 'bg-primary' ) , count( draw( { color : 'accent' } ) , 'bg-accent' ) , count( draw( { color : 'pink' } ) , 'bg-primary' ) ] ).toEqual( [ 1 , 1 , 1 ] ) ;
        } ) ;

        test( 'grow under the pointer with `wave`, and only then' , () =>
        {
            const still = draw() ;

            point( still , 'Move' , 50 , { buttons : 0 } ) ;
            expect( styleOf( still , 'C' ) ).toBeUndefined() ;

            const view = draw( { wave : true } ) ;

            expect( styleOf( view , 'C' ) ).toBeUndefined() ;

            point( view , 'Move' , 50 , { buttons : 0 } ) ;
            expect( styleOf( view , 'C' ) ).toEqual( { scale : 1.9 , translate : '-22px' } ) ;
            expect( styleOf( view , 'A' ).scale ).toBeLessThan( styleOf( view , 'B' ).scale ) ;

            view.current.props.onPointerLeave( { isPrimary : true } ) ;
            expect( styleOf( view , 'C' ) ).toBeUndefined() ;

            point( view , 'Down' , 50 , { pointerType : 'touch' } ) ;
            expect( styleOf( view , 'C' ).translate ).toBe( '-44px' ) ;

            point( view , 'Up' , 50 , { pointerType : 'touch' } ) ;
            expect( styleOf( view , 'C' ) ).toBeUndefined() ;
        } ) ;

        test( 'say where a press goes, when it is not the one that is pointed' , () =>
        {
            const view = draw( { wave : true } ) ;

            point( view , 'Down' , 50 ) ;
            expect( bubbles( view ) ).toEqual( [] ) ;

            point( view , 'Move' , 30 ) ;
            expect( [ at( view ) , bubbles( view ) ] ).toEqual( [ 'C' , [ 'C' ] ] ) ;
        } ) ;

        test( 'stay still for a reader who asked for less motion' , () =>
        {
            const before = window.matchMedia ;

            window.matchMedia = () => ( { matches : true } ) ;

            try
            {
                const view = draw( { wave : true } ) ;

                point( view , 'Move' , 50 , { buttons : 0 } ) ;
                expect( styleOf( view , 'C' ) ).toBeUndefined() ;
            }
            finally
            {
                window.matchMedia = before ;
            }
        } ) ;

        test( 'are graduations, and the bubble opens over the list' , () =>
        {
            const view = draw( { side : LEFT , ticks : true } ) ;

            expect( written( view ) ).toBe( '' ) ;

            point( view , 'Down' , 45 ) ;

            const bubble = findElement( view.current , ( { props : { className } } ) => className?.includes( 'bg-neutral' ) && !className.includes( 'hidden' ) ) ;

            expect( bubble.props.className ).toContain( 'left-full' ) ;
        } ) ;
    } ) ;
} ) ;
