import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { compile } from 'tailwindcss' ;

import FilterOption   from '../../../src/components/filters/FilterOption' ;
import MetaDates      from '../../../src/components/labels/MetaDates' ;
import LinkCard       from '../../../src/components/links/LinkCard' ;
import FileName       from '../../../src/components/media/preview/FileName' ;
import BarList        from '../../../src/components/metrics/BarList' ;
import PickerTrigger  from '../../../src/components/pickers/PickerTrigger' ;
import SchedulerEvent from '../../../src/components/scheduler/SchedulerEvent' ;
import FieldRow       from '../../../src/components/tables/FieldRow' ;

import { getChartTooltipClasses , getChartTooltipItemClasses } from '../../../src/themes/charts/tooltip' ;
import { getBarListLabelClasses , getBarListRowClasses }       from '../../../src/themes/components/barList' ;

import { TRUNCATE_NAME } from '../../../src/themes/typography/textOverflow' ;

import { withLocale } from '../../support/locale' ;

const read = path => readFileSync( new URL( `../../../${ path }` , import.meta.url ) , 'utf8' ) ;

const draw = element => renderToStaticMarkup( withLocale( {} , element ) ) ;

/** The classes of the element that directly holds a text. */
const around = ( html , text ) => html.match( new RegExp( `class="([^"]*)"[^>]*>[^<]*${ text }` ) )?.[ 1 ].split( ' ' ) ?? [] ;

const NAME = 'A long name' ;

const bar    = <BarList data={ [ { name : NAME , value : 1 } ] } /> ;
const card   = <LinkCard animated={ false } title={ NAME } /> ;
const choice = <PickerTrigger onOpen={ () => {} } title={ NAME } /> ;
const file   = <FileName name={ NAME } /> ;
const button = <FileName name={ NAME } onOpen={ () => {} } /> ;
const option = <FilterOption label={ NAME } /> ;

describe( 'a long name, in larger texts' , () =>
{
    test( 'one line at 100 %, two from 150 %' , async () =>
    {
        const css = ( await compile( `${ read( 'node_modules/tailwindcss/theme.css' ) } ${ read( 'src/themes/base.css' ) } @tailwind utilities ;` ) ).build( TRUNCATE_NAME.split( ' ' ) ) ;

        expect( css ).toMatch( /\.truncate \{[^}]*white-space: nowrap/ ) ;
        expect( css ).toMatch( /\[data-display-text~="large"\] \*, \[data-display-spacing="wide"\] \*\) \{[^}]*-webkit-line-clamp: 2/ ) ;
        expect( css ).toMatch( /\[data-display-text~="large"\] \*, \[data-display-spacing="wide"\] \*\) \{[^}]*white-space: normal/ ) ;
    } ) ;

    test.each
    ( [
        [ 'a bar'      , bar ] ,
        [ 'a card'     , card ] ,
        [ 'a choice'   , choice ] ,
        [ 'a file'     , file ] ,
        [ 'its button' , button ] ,
        [ 'an option'  , option ] ,
    ] )( '%s' , ( _name , element ) =>
    {
        expect( around( draw( element ) , NAME ) ).toEqual( expect.arrayContaining( TRUNCATE_NAME.split( ' ' ) ) ) ;
    } ) ;

    test( 'a class given to the title of a card still replaces the cut' , () =>
    {
        expect( around( draw( <LinkCard animated={ false } title={ NAME } titleClassName="line-clamp-3" /> ) , NAME ).join( ' ' ) ).not.toMatch( /truncate|text-large/ ) ;
    } ) ;

    test( 'the row of a bar follows its name, its height is the one of before at 100 %' , () =>
    {
        expect( getBarListRowClasses( { size : 'lg' } ).split( ' ' ) ).toEqual( expect.arrayContaining( [ 'h-10' , 'text-longer:h-auto' ] ) ) ;
        expect( getBarListLabelClasses() ).toContain( 'text-longer:py-1.5' ) ;
    } ) ;

    test( 'an event of the planning stays on one line : its height is counted' , () =>
    {
        const event = { end : Date.parse( '2026-01-05T10:00' ) , id : 'a' , start : Date.parse( '2026-01-05T09:00' ) , title : NAME } ;

        expect( around( draw( <SchedulerEvent event={ event } /> ) , NAME ) ).toEqual( [ 'truncate' ] ) ;
    } ) ;

    test( 'a label, a date with its hour and the line of a tooltip wrap instead of running out' , () =>
    {
        expect( around( draw( <table><tbody><FieldRow label={ NAME } value="1" /></tbody></table> ) , NAME ) ).toContain( 'text-longer:whitespace-normal' ) ;
        expect( draw( <MetaDates value={ { created : '2026-01-05T10:00:00Z' } } /> ) ).toContain( 'whitespace-nowrap text-longer:whitespace-normal' ) ;
        expect( getChartTooltipItemClasses() ).toContain( 'text-longer:whitespace-normal' ) ;
        expect( getChartTooltipClasses() ).toContain( 'text-longer:max-w-' ) ;
    } ) ;

    test( 'the entries of the rail grow, except folded into icons' , () =>
    {
        const css = read( 'src/display/ui/rail/styles/rail.module.css' ) ;

        const grown = css.indexOf( ':root[data-display-text~="large"] &' ) ;

        expect( css.slice( grown , grown + 500 ) ).toMatch( /height\s*: auto ;[\s\S]*-webkit-line-clamp : 2/ ) ;

        // Of the same weight, so the last one wins.
        expect( css.indexOf( ':root[data-sidebar="rail"] & { height : 2.75rem ; }' ) ).toBeGreaterThan( grown ) ;
    } ) ;
} ) ;
