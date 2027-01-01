import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ChoiceTile from '../../../src/components/choices/ChoiceTile' ;

import { findElement } from '../../support/hook' ;

const render = props => renderToStaticMarkup( <ChoiceTile label="At home" { ...props } /> ) ;

const classesOf = ( html , tag ) => new RegExp( `<${ tag }[^>]* class="([^"]*)"|<${ tag } class="([^"]*)"` ).exec( html ).slice( 1 ).find( Boolean ).split( ' ' ) ;

const tickOf = html => /<svg[^>]*class="([^"]*)"[^>]*>(?!.*<svg)/.exec( html )[ 1 ].split( ' ' ) ;

describe( 'ChoiceTile' , () =>
{
    test( 'holds a real control, a checkbox or a radio, kept inside the tile' , () =>
    {
        const checkbox = render() ;
        const radio    = render( { checked : true , name : 'delivery' , type : 'radio' , value : 'home' } ) ;

        expect( checkbox ).toMatch( /^<label [^>]*><input[^>]* type="checkbox"/ ) ;
        expect( radio ).toMatch( /<input(?=[^>]* type="radio")(?=[^>]* name="delivery")(?=[^>]* value="home")(?=[^>]* checked="")/ ) ;

        expect( classesOf( checkbox , 'input' ) ).toEqual( expect.arrayContaining( [ 'sr-only' , 'inset-y-0' , 'h-full' ] ) ) ;
        expect( classesOf( checkbox , 'label' ) ).toContain( 'relative' ) ;
    } ) ;

    test( 'the look of the choice card, with the field radius and an opaque ground' , () =>
    {
        const rest   = classesOf( render() , 'label' ) ;
        const chosen = classesOf( render( { checked : true } ) , 'label' ) ;

        expect( rest ).toEqual( expect.arrayContaining( [ 'rounded-(--radius-field)' , 'border-base-300' , 'bg-base-100' , 'hover:border-primary/40' ] ) ) ;
        expect( chosen ).toEqual( expect.arrayContaining( [ 'rounded-(--radius-field)' , 'border-primary' , 'bg-[color-mix(in_oklab,var(--color-primary)_5%,var(--color-base-100))]' ] ) ) ;

        for ( const replaced of [ 'rounded-box' , 'border-base-300/60' , 'hover:bg-base-200/30' ] )
        {
            expect( rest ).not.toContain( replaced ) ;
        }

        expect( chosen ).not.toContain( 'bg-primary/5' ) ;
        expect( chosen.filter( name => name.startsWith( 'hover:' ) ) ).toEqual( [] ) ;
    } ) ;

    test( 'nothing moves when it is chosen : the tick keeps its place, the name its width' , () =>
    {
        const rest   = render() ;
        const chosen = render( { checked : true } ) ;

        expect( tickOf( rest ) ).toContain( 'opacity-0' ) ;
        expect( tickOf( chosen ) ).not.toContain( 'opacity-0' ) ;
        expect( tickOf( rest ).filter( name => name !== 'opacity-0' ) ).toEqual( tickOf( chosen ) ) ;

        expect( rest ).toContain( '<span class="text-sm">At home</span>' ) ;
        expect( chosen ).toContain( '<span class="text-sm [-webkit-text-stroke:0.035em_currentColor]">At home</span>' ) ;

        // A heavier weight has wider letters.
        expect( chosen ).not.toMatch( /font-(medium|semibold|bold)/ ) ;
    } ) ;

    test( 'the mark is decorative, the mark and the sentence are optional' , () =>
    {
        const html = render( { helper : 'In two days.' , mark : <i data-mark /> } ) ;

        expect( html ).toMatch( /<span aria-hidden="true"[^>]*><i data-mark/ ) ;
        expect( html ).toContain( '>In two days.</span>' ) ;

        expect( render().match( /<span/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'disabled, it is dimmed and does not answer the pointer' , () =>
    {
        const html    = render( { disabled : true } ) ;
        const classes = classesOf( html , 'label' ) ;

        expect( html ).toMatch( /<input[^>]* disabled=""/ ) ;
        expect( classes ).toEqual( expect.arrayContaining( [ 'cursor-not-allowed' , 'opacity-60' ] ) ) ;
        expect( classes ).not.toContain( 'cursor-pointer' ) ;
        expect( classes ).not.toContain( 'hover:border-primary/40' ) ;
    } ) ;

    test( 'alone in a column, it takes the height of its content' , () =>
    {
        const html = render() ;

        expect( classesOf( html , 'label' ).filter( name => /^(min-)?h-/.test( name ) ) ).toEqual( [] ) ;
        expect( html ).toContain( 'min-h-7.5' ) ;
    } ) ;

    test( 'an unknown state is not chosen' , () =>
    {
        const { props } = findElement( ChoiceTile( { checked : null , label : 'At home' } ) , ( { type } ) => type === 'input' ) ;

        expect( props.checked ).toBe( false ) ;
    } ) ;

    test( 'className has the last word' , () =>
    {
        const classes = classesOf( render( { className : 'px-5' } ) , 'label' ) ;

        expect( classes ).toContain( 'px-5' ) ;
        expect( classes ).not.toContain( 'px-3' ) ;
    } ) ;

    test( 'className changes the corners and the ground, under the pointer too' , () =>
    {
        const classes = classesOf( render( { className : 'rounded-2xl bg-base-200' } ) , 'label' ) ;

        expect( classes.filter( name => name.startsWith( 'rounded-' ) ) ).toEqual( [ 'rounded-2xl' ] ) ;
        expect( classes.filter( name => name.includes( 'bg-' ) ) ).toEqual( [ 'bg-base-200' ] ) ;
    } ) ;

    test( 'onChange gets the state, then the event' , () =>
    {
        const calls = [] ;
        const event = { target : { checked : true } } ;

        const controlOf = props => findElement( ChoiceTile( { label : 'At home' , ...props } ) , ( { type } ) => type === 'input' ).props ;

        controlOf( { onChange : ( ...args ) => calls.push( args ) } ).onChange( event ) ;

        expect( calls ).toEqual( [ [ true , event ] ] ) ;
        expect( () => controlOf().onChange( event ) ).not.toThrow() ;
    } ) ;
} ) ;
