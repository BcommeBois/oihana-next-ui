import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ChoiceTile  from '../../../src/components/choices/ChoiceTile' ;
import ChoiceTiles from '../../../src/components/choices/ChoiceTiles' ;

import { findElement , runHook } from '../../support/hook' ;

const OPTIONS =
[
    { helper : 'In two days.' , label : 'At home' , value : 'home' } ,
    { className : 'sm:col-span-2' , label : 'In store' , value : 'store' } ,
    { disabled : true , label : 'By drone' , value : 'drone' } ,
] ;

const render = props => renderToStaticMarkup( <ChoiceTiles options={ OPTIONS } { ...props } /> ) ;

const rootOf   = html => /^<div[^>]*>/.exec( html )[ 0 ] ;
const inputsOf = html => html.match( /<input[^>]*>/g ) ;
const gridOf   = html => /<div class="(grid [^"]*)"/.exec( html )[ 1 ].split( ' ' ) ;
const namesOf  = html => new Set( inputsOf( html ).map( input => / name="([^"]+)"/.exec( input )[ 1 ] ) ) ;

/** What `onChange` gets when the tile of `value` is pressed. */
const press = ( props , value , checked = true ) =>
{
    const calls = [] ;
    const { current , unmount } = runHook( () => ChoiceTiles( { onChange : next => calls.push( next ) , options : OPTIONS , ...props } ) ) ;

    findElement( current , element => element.type === ChoiceTile && element.props.value === value ).props.onChange( checked ) ;
    unmount() ;

    return calls ;
} ;

describe( 'ChoiceTiles' , () =>
{
    test( 'one answer : a group of radios that share one name' , () =>
    {
        const html   = render( { value : 'store' } ) ;
        const inputs = inputsOf( html ) ;

        expect( rootOf( html ) ).toContain( 'role="radiogroup"' ) ;
        expect( inputs.every( input => input.includes( 'type="radio"' ) ) ).toBe( true ) ;
        expect( inputs.map( input => input.includes( 'checked=""' ) ) ).toEqual( [ false , true , false ] ) ;
        expect( namesOf( html ).size ).toBe( 1 ) ;
        expect( namesOf( render( { name : 'delivery' } ) ) ).toEqual( new Set( [ 'delivery' ] ) ) ;
    } ) ;

    test( 'two groups of a page do not share their name' , () =>
    {
        const html = renderToStaticMarkup( <><ChoiceTiles options={ OPTIONS } /><ChoiceTiles options={ OPTIONS } /></> ) ;

        expect( namesOf( html ).size ).toBe( 2 ) ;
    } ) ;

    test( 'several answers : a group of checkboxes' , () =>
    {
        const html   = render( { multiple : true , value : [ 'home' , 'drone' ] } ) ;
        const inputs = inputsOf( html ) ;

        expect( rootOf( html ) ).toContain( 'role="group"' ) ;
        expect( inputs.every( input => input.includes( 'type="checkbox"' ) ) ).toBe( true ) ;
        expect( inputs.map( input => input.includes( 'checked=""' ) ) ).toEqual( [ true , false , true ] ) ;
        expect( inputsOf( render( { multiple : true } ) ).some( input => input.includes( 'checked=""' ) ) ).toBe( false ) ;
    } ) ;

    test( 'gives back the value of the option as it is' , () =>
    {
        const options = [ { label : 'One' , value : 1 } , { label : 'None' , value : '' } ] ;

        expect( press( {} , 'home' ) ).toEqual( [ 'home' ] ) ;
        expect( press( { options } , 1 ) ).toEqual( [ 1 ] ) ;
        expect( press( { options , value : 1 } , '' ) ).toEqual( [ '' ] ) ;
    } ) ;

    test( 'a number and its text are two answers' , () =>
    {
        const options = [ { label : 'Number' , value : 0 } , { label : 'Text' , value : '0' } ] ;

        expect( inputsOf( render( { options , value : 0 } ) ).map( input => input.includes( 'checked=""' ) ) ).toEqual( [ true , false ] ) ;

        const { current , unmount } = runHook( () => ChoiceTiles( { options } ) ) ;
        const keyOf = value => findElement( current , element => element.type === ChoiceTile && element.props.value === value ).key ;

        expect( keyOf( 0 ) ).not.toBe( keyOf( '0' ) ) ;
        unmount() ;
    } ) ;

    test( 'several answers : adds, removes, and keeps what is in no option' , () =>
    {
        const value = [ 'gone' , 'home' ] ;

        expect( press( { multiple : true , value } , 'store' ) ).toEqual( [ [ 'gone' , 'home' , 'store' ] ] ) ;
        expect( press( { multiple : true , value } , 'home' , false ) ).toEqual( [ [ 'gone' ] ] ) ;
        expect( press( { multiple : true } , 'store' ) ).toEqual( [ [ 'store' ] ] ) ;
        expect( value ).toEqual( [ 'gone' , 'home' ] ) ;
    } ) ;

    test( 'one column on a phone, then what is asked, or another grid' , () =>
    {
        expect( gridOf( render() ) ).toEqual( [ 'grid' , 'gap-2' , 'grid-cols-1' ] ) ;
        expect( gridOf( render( { columns : 2 } ) ) ).toEqual( [ 'grid' , 'gap-2' , 'grid-cols-1' , 'sm:grid-cols-2' ] ) ;
        expect( gridOf( render( { columns : 3 } ) ) ).toEqual( [ 'grid' , 'gap-2' , 'grid-cols-1' , 'sm:grid-cols-3' ] ) ;
        expect( gridOf( render( { columns : 7 } ) ) ).toEqual( [ 'grid' , 'gap-2' , 'grid-cols-1' ] ) ;
        expect( gridOf( render( { gridClassName : 'grid-cols-2' } ) ) ).toEqual( [ 'grid' , 'gap-2' , 'grid-cols-2' ] ) ;

        expect( render().match( /sm:col-span-2/g ) ).toHaveLength( 1 ) ;
    } ) ;

    test( 'is named by its title, or by the one of the page' , () =>
    {
        const titled = render( { 'aria-label' : 'Ignored' , label : 'Delivery' } ) ;
        const id     = /aria-labelledby="([^"]+)"/.exec( rootOf( titled ) )[ 1 ] ;

        expect( titled ).toMatch( new RegExp( `<span[^>]* id="${ id }"[^>]*>` ) ) ;
        expect( titled ).not.toContain( 'Ignored' ) ;

        expect( rootOf( render( { 'aria-label' : 'Delivery' } ) ) ).toContain( 'aria-label="Delivery"' ) ;
        expect( rootOf( render( { 'aria-labelledby' : 'title' } ) ) ).toContain( 'aria-labelledby="title"' ) ;
    } ) ;

    test( 'is tied to its help, or to its error, which comes first' , () =>
    {
        for ( const props of [ { helper : 'Words' } , { error : 'Words' , helper : 'Help' } ] )
        {
            const html = render( props ) ;
            const id   = /aria-describedby="([^"]+)"/.exec( rootOf( html ) )[ 1 ] ;

            expect( html ).toMatch( new RegExp( `<p[^>]* id="${ id }"[^>]*>Words</p>` ) ) ;
            expect( html ).not.toContain( '>Help<' ) ;
        }

        expect( render() ).not.toContain( 'aria-describedby' ) ;
    } ) ;

    test( 'disables one answer, or all of them' , () =>
    {
        const disabled = html => inputsOf( html ).map( input => input.includes( 'disabled=""' ) ) ;

        expect( disabled( render() ) ).toEqual( [ false , false , true ] ) ;
        expect( disabled( render( { disabled : true } ) ) ).toEqual( [ true , true , true ] ) ;
    } ) ;

    test( 'stacked : the columns and the tiles follow the width of the group' , () =>
    {
        const plain   = render( { columns : 3 } ) ;
        const stacked = render( { columns : 3 , stacked : true } ) ;

        expect( gridOf( stacked ) ).toEqual( expect.arrayContaining( [ 'grid-cols-1' , '@2xs:grid-cols-3' ] ) ) ;
        expect( gridOf( stacked ) ).not.toContain( 'sm:grid-cols-3' ) ;
        expect( rootOf( stacked ) ).toContain( '@container' ) ;
        expect( stacked.match( /@2xs:flex-col/g ) ).toHaveLength( OPTIONS.length ) ;
        expect( stacked.match( /@2xs:absolute/g ) ).toHaveLength( OPTIONS.length ) ;

        expect( gridOf( plain ) ).toContain( 'sm:grid-cols-3' ) ;
        expect( plain ).not.toContain( '@' ) ;
    } ) ;
} ) ;
