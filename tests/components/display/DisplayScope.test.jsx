import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import DisplayScopeContext from '../../../src/components/display/context' ;
import DisplayContent      from '../../../src/components/display/DisplayContent' ;
import DisplayScope        from '../../../src/components/display/DisplayScope' ;
import DisplayTools        from '../../../src/components/display/DisplayTools' ;
import useBlockDisplay , { BLOCK_LEVELS } from '../../../src/components/display/useBlockDisplay' ;

import DisplayContext from '../../../src/contexts/display/context' ;

import displayTools from '../../../src/@locale/components/displayTools' ;

import { runHook }    from '../../support/hook' ;
import { withLocale } from '../../support/locale' ;

const nothing = () => {} ;

const block = { canEnlarge : true , canReduce : true , enlarge : nothing , isContrasted : false , isPageContrasted : false , reduce : nothing , reset : nothing , text : 100 , toggleContrast : nothing } ;

const draw = ( element , { display = block , locale = {} } = {} ) => renderToStaticMarkup( withLocale( locale , <DisplayScopeContext value={ display }>{ element }</DisplayScopeContext> ) ) ;

const page = isContrasted => new Map( [ [ DisplayContext , { ...DisplayContext._currentValue , isContrasted } ] ] ) ;

const GLOBALS = [ 'localStorage' , 'StorageEvent' , 'window' ] ;

let before ;
let mounted = [] ;
let stored ;

const open = ( key , subject , contexts ) =>
{
    const hook = runHook( () => useBlockDisplay( key , subject?.current ) , contexts ) ;

    mounted.push( hook ) ;

    return Object.assign( () => hook.current , { render : hook.render } ) ;
} ;

beforeEach( () =>
{
    before = Object.fromEntries( GLOBALS.map( name => [ name , globalThis[ name ] ] ) ) ;
    stored = new Map() ;

    globalThis.localStorage = { getItem : key => stored.get( key ) ?? null , removeItem : key => stored.delete( key ) , setItem : ( key , value ) => stored.set( key , value ) } ;
    globalThis.StorageEvent = class extends Event {} ;
    globalThis.window       = new EventTarget() ;
} ) ;

afterEach( () =>
{
    for ( const hook of mounted )
    {
        hook.unmount() ;
    }

    mounted = [] ;

    for ( const name of GLOBALS )
    {
        if ( before[ name ] === undefined )
        {
            delete globalThis[ name ] ;
        }
        else
        {
            globalThis[ name ] = before[ name ] ;
        }
    }
} ) ;

describe( 'useBlockDisplay' , () =>
{
    test( 'goes from one size to the next, and stops at both ends' , () =>
    {
        const display = open() ;

        const seen = [ display().text ] ;

        for ( let rank = 0 ; rank < BLOCK_LEVELS.length ; rank++ )
        {
            display().enlarge() ;
            seen.push( display().text ) ;
        }

        expect( seen ).toEqual( [ 100 , 125 , 150 , 200 , 200 , 200 ] ) ;
        expect( display() ).toMatchObject( { canEnlarge : false , canReduce : true } ) ;

        display().reset() ;
        display().reduce() ;
        display().reduce() ;

        expect( display() ).toMatchObject( { canEnlarge : true , canReduce : false , text : 75 } ) ;
    } ) ;

    test( 'the size and the contrast do not undo each other' , () =>
    {
        const display = open() ;

        display().toggleContrast() ;
        display().enlarge() ;

        expect( display() ).toMatchObject( { isContrasted : true , text : 125 } ) ;

        display().reset() ;

        expect( display() ).toMatchObject( { isContrasted : true , text : 100 } ) ;

        display().toggleContrast() ;

        expect( display().isContrasted ).toBe( false ) ;
    } ) ;

    test( 'without a key, nothing is kept' , () =>
    {
        open()().enlarge() ;

        expect( stored.size ).toBe( 0 ) ;
        expect( open()().text ).toBe( 100 ) ;
    } ) ;

    test( 'without a key, another subject starts at 100 again' , () =>
    {
        const subject = { current : 'a.md' } ;
        const display = open( undefined , subject ) ;

        display().enlarge() ;
        expect( display().text ).toBe( 125 ) ;

        subject.current = 'b.md' ;
        display.render() ;

        expect( display().text ).toBe( 100 ) ;
    } ) ;

    test( 'with a key, every block that has it follows, and it is read again' , () =>
    {
        const one   = open( 'reading' ) ;
        const other = open( 'reading' ) ;

        one().enlarge() ;
        one().toggleContrast() ;

        expect( other() ).toMatchObject( { isContrasted : true , text : 125 } ) ;
        expect( open( 'reading' )() ).toMatchObject( { isContrasted : true , text : 125 } ) ;
        expect( open( 'mine' )() ).toMatchObject( { isContrasted : false , text : 100 } ) ;
    } ) ;

    test( 'a size nobody knows is the normal one' , () =>
    {
        for ( const value of [ '{"text":300}' , '"large"' , '{ broken' ] )
        {
            stored.set( 'reading' , value ) ;

            expect( open( 'reading' )().text ).toBe( 100 ) ;
        }
    } ) ;

    test( 'a page in more contrast has nothing to add' , () =>
    {
        stored.set( 'reading' , '{"contrast":"more","text":150}' ) ;

        expect( open( 'reading' , undefined , page( true ) )() ).toMatchObject( { isContrasted : false , isPageContrasted : true , text : 150 } ) ;
    } ) ;
} ) ;

describe( 'DisplayTools' , () =>
{
    test( 'three buttons for the size, one for the contrast, all named' , () =>
    {
        const html = draw( <DisplayTools /> , { display : { ...block , canEnlarge : false , text : 200 } } ) ;

        expect( html.match( /<button/g ) ).toHaveLength( 4 ) ;
        expect( html ).toMatch( /role="group"/ ) ;
        expect( html ).toMatch( /<button(?=[^>]*aria-label="Enlarge the text")(?=[^>]*disabled)/ ) ;
        expect( html ).not.toMatch( /<button(?=[^>]*aria-label="Reduce the text")(?=[^>]*disabled)/ ) ;
        expect( html ).toMatch( /aria-label="200\s?%, Normal size"/ ) ;
        expect( html ).toMatch( /<button(?=[^>]*aria-label="More contrast")(?=[^>]*aria-pressed="false")/ ) ;
    } ) ;

    test( 'its texts are those of the application' , () =>
    {
        expect( draw( <DisplayTools /> , { locale : { components : { displayTools : displayTools.fr } } } ) ).toContain( 'aria-label="Agrandir le texte"' ) ;
        expect( Object.keys( displayTools.fr ) ).toEqual( Object.keys( displayTools.en ) ) ;
    } ) ;

    test( 'the contrast is not there when the page has it' , () =>
    {
        const display = { ...block , isPageContrasted : true } ;

        expect( draw( <DisplayTools /> , { display } ) ).not.toContain( 'More contrast' ) ;
        expect( draw( <DisplayTools showTextSize={ false } /> , { display } ) ).toBe( '' ) ;
    } ) ;

    test( 'out of a scope, nothing' , () =>
    {
        expect( draw( <DisplayTools /> , { display : null } ) ).toBe( '' ) ;
    } ) ;
} ) ;

describe( 'DisplayContent' , () =>
{
    test( 'says nothing at the normal size' , () =>
    {
        expect( draw( <DisplayContent>text</DisplayContent> ) ).not.toMatch( /data-display|style=/ ) ;
        expect( draw( <DisplayContent>text</DisplayContent> , { display : null } ) ).toContain( 'text' ) ;
    } ) ;

    test( 'is zoomed inside its ground' , () =>
    {
        const html = draw( <DisplayContent>text</DisplayContent> , { display : { ...block , isContrasted : true , text : 150 } } ) ;

        expect( html ).toMatch( /^<div data-display-contrast="more" class="[^"]*bg-base-100[^"]*"><div data-display-zoom="" style="--display-zoom:1.5">text<\/div><\/div>$/ ) ;
    } ) ;
} ) ;

describe( 'DisplayScope' , () =>
{
    test( 'has its bar above, or leaves it to the page' , () =>
    {
        const render = element => renderToStaticMarkup( withLocale( {} , element ) ) ;

        const whole = render( <DisplayScope><p>text</p></DisplayScope> ) ;

        expect( whole.indexOf( 'role="group"' ) ).toBeGreaterThan( -1 ) ;
        expect( whole.indexOf( 'role="group"' ) ).toBeLessThan( whole.indexOf( '<p>text</p>' ) ) ;

        expect( render( <DisplayScope tools={ false }><p>text</p></DisplayScope> ) ).toBe( '<p>text</p>' ) ;
        expect( render( <DisplayScope tools={ false }><DisplayTools /></DisplayScope> ) ).toContain( 'role="group"' ) ;
    } ) ;
} ) ;
