import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LinkCard from '../../src/components/links/LinkCard' ;

const render = props => renderToStaticMarkup( <LinkCard animated={ false } display="flex" title="Title" { ...props } /> ) ;

const count = ( html , text ) => html.split( text ).length - 1 ;

/** The classes of the element that directly holds a text. */
const classesAround = ( html , text ) => html.match( new RegExp( `class="([^"]*)"[^>]*>${ text }<` ) )?.[ 1 ].split( ' ' ) ?? [] ;

const NARROW = { end : 'End' , middle : 'Middle' , start : 'Start' , subtitle : 'Subtitle' } ;

describe( 'a row of LinkCard' , () =>
{
    test( 'without `narrow`, is the row it always was' , () =>
    {
        expect( render( { after : <i>after</i> , before : <i>before</i> , href : '/a' , right : <b>right</b> } ) ).toBe
        (
            '<a class="group card card-side relative bg-base-200 shadow-sm overflow-hidden cursor-pointer transition-[transform,box-shadow] duration-300 ease-out hover:bg-base-300 hover:shadow-md" href="/a">'
            + '<div class="card-body min-w-0 gap-0.5 p-3!"><i>before</i>'
            + '<span class="text-base font-medium transition-colors duration-200 truncate text-longer:line-clamp-2 text-longer:whitespace-normal text-longer:wrap-break-word group-hover:text-primary">Title</span>'
            + '<i>after</i></div>'
            + '<div class="flex shrink-0 items-center pr-3"><b>right</b></div></a>'
        ) ;

        const full = { accentColor : '#f00' , imageTopLeft : 'corner' , imageUrl : '/a.png' , right : 'right' } ;

        expect( render( { ...full , narrow : null } ) ).toBe( render( full ) ) ;
        expect( render( full ) ).not.toContain( 'max-sm:' ) ;
        expect( render( full ) ).toContain( 'relative h-full w-16 shrink-0 overflow-hidden sm:w-24' ) ;
    } ) ;

    test( 'a card ignores `narrow`' , () =>
    {
        for ( const display of [ 'grid' , 'masonry' , undefined ] )
        {
            const props = { accentColor : '#f00' , display , imageUrl : '/a.png' , left : 'left' , right : 'right' } ;

            expect( render( { ...props , narrow : { ...NARROW , thumb : 'thumb' } } ) ).toBe( render( props ) ) ;
        }
    } ) ;
} ) ;

describe( 'the narrow shape of a row' , () =>
{
    test( 'writes the title, the link, the image and the actions once' , () =>
    {
        const html = render( { href : '/a' , imageAlt : '' , imageUrl : '/a.png' , narrow : NARROW , right : <b>right</b> } ) ;

        expect( count( html , '>Title<' ) ).toBe( 1 ) ;
        expect( count( html , '<a ' ) ).toBe( 1 ) ;
        expect( count( html , '<img' ) ).toBe( 1 ) ;
        expect( count( html , '<b>right</b>' ) ).toBe( 1 ) ;
        expect( html ).toContain( 'size-10 max-sm:rounded-lg sm:h-full sm:w-24' ) ;
    } ) ;

    test( 'its own zones are hidden from `sm`, those of the row under it' , () =>
    {
        const html = render( { after : 'After' , before : 'Before' , left : 'Left' , narrow : { ...NARROW , thumb : 'Thumb' } } ) ;

        for ( const zone of [ 'End' , 'Middle' , 'Start' , 'Subtitle' , 'Thumb' ] )
        {
            expect( classesAround( html , zone ) ).toContain( 'sm:hidden' ) ;
        }

        for ( const zone of [ 'After' , 'Before' , 'Left' ] )
        {
            expect( classesAround( html , zone ) ).toContain( 'max-sm:hidden' ) ;
        }
    } ) ;

    test( 'an empty zone leaves nothing' , () =>
    {
        const html = render( { narrow : {} } ) ;

        expect( count( html , '<div' ) ).toBe( 2 ) ;
        expect( html ).not.toContain( 'row-start-2' ) ;
        expect( html ).not.toContain( 'row-start-3' ) ;
        expect( html ).toContain( 'max-sm:col-span-full' ) ;
    } ) ;

    test( 'the last line is closer to the title without a middle' , () =>
    {
        expect( classesAround( render( { narrow : { start : 'Start' } } ) , 'Start' ) ).toContain( 'mt-1.5' ) ;
        expect( classesAround( render( { narrow : { middle : 'Middle' , start : 'Start' } } ) , 'Start' ) ).toContain( 'mt-3' ) ;
    } ) ;

    test( 'the size of the thumbnail stays out of the row' , () =>
    {
        const html = render( { imageUrl : '/a.png' , narrow : { thumbClassName : 'size-14' } } ) ;

        expect( html ).toContain( 'max-sm:rounded-lg size-14 sm:h-full sm:w-24' ) ;
        expect( html ).not.toContain( 'size-10' ) ;
    } ) ;

    test( 'a thumbnail of its own hides the image, and `left` leaves it to the narrow shape' , () =>
    {
        const own = render( { imageUrl : '/a.png' , narrow : { thumb : 'Thumb' } } ) ;

        expect( own ).toContain( 'flex-none self-stretch max-sm:hidden' ) ;
        expect( count( own , '<img' ) ).toBe( 1 ) ;
        expect( own ).toContain( 'loading="lazy"' ) ;

        const beside = render( { imageUrl : '/a.png' , left : 'Left' , narrow : {} } ) ;

        expect( beside ).toContain( 'col-start-1 row-start-1 self-start sm:hidden' ) ;
        expect( count( beside , '<img' ) ).toBe( 1 ) ;
    } ) ;

    test( 'the band goes to the edge of the card, when there is one in the row' , () =>
    {
        const band = 'rounded-[inherit] sm:hidden' ;

        expect( render( { accentColor : '#f00' , imageUrl : '/a.png' , narrow : {} } ) ).toContain( band ) ;
        expect( render( { accentColor : '#f00' , narrow : { thumb : 'Thumb' } } ) ).toContain( band ) ;
        expect( render( { accentColor : '#f00' , narrow : {} } ) ).not.toContain( band ) ;
    } ) ;

    test( 'the classes of the caller have the last word' , () =>
    {
        const html = render( { narrow : NARROW , right : 'Right' , rightClassName : 'max-sm:hidden' } ) ;

        expect( classesAround( html , 'Right' ) ).toContain( 'max-sm:hidden' ) ;
        expect( classesAround( html , 'End' ) ).not.toContain( 'max-sm:hidden' ) ;
    } ) ;

    test( 'keeps the meaning of `navigable` and of `disabled`' , () =>
    {
        const html = render( { disabled : true , href : '/a' , narrow : NARROW , navigable : false } ) ;

        expect( html ).not.toContain( '<a ' ) ;
        expect( html ).toContain( 'opacity-60 pointer-events-none' ) ;
    } ) ;
} ) ;
