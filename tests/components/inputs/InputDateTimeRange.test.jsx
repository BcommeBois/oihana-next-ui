import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import InputDateTimePicker from '../../../src/components/inputs/InputDateTimePicker' ;
import InputDateTimeRange  from '../../../src/components/inputs/InputDateTimeRange' ;

const START = new Date( 2026 , 11 , 28 , 14 ) ;
const END   = new Date( 2026 , 11 , 28 , 15 ) ;

const draw = props => renderToStaticMarkup( <InputDateTimeRange { ...props } /> ) ;

const attribute = ( markup , name ) => [ ...markup.matchAll( new RegExp( ` ${ name }="([^"]*)"` , 'g' ) ) ].map( ( [ , value ] ) => value ) ;

describe( 'InputDateTimeRange' , () =>
{
    test( 'two fields in a group that its label names' , () =>
    {
        const markup = draw( { label : 'Slot' , value : { start : START , end : END } } ) ;

        const [ labelId ] = attribute( markup , 'aria-labelledby' ) ;

        expect( markup ).toStartWith( '<fieldset' ) ;
        expect( markup ).toContain( `id="${ labelId }">Slot</span>` ) ;
        expect( markup ).toContain( '>Start</span></label>' ) ;
        expect( markup ).toContain( '>End</span></label>' ) ;
        expect( attribute( markup , 'value' ) ).toEqual( [ '28/12/2026 14:00' , '28/12/2026 15:00' ] ) ;
        expect( attribute( markup , 'aria-label' ) ).toEqual( [ 'Clear the start' , 'Clear the end' ] ) ;
    } ) ;

    test( 'milliseconds and ISO texts are read too' , () =>
    {
        expect( attribute( draw( { defaultValue : { start : START.getTime() , end : END.toISOString() } } ) , 'value' ) ).toEqual( [ '28/12/2026 14:00' , '28/12/2026 15:00' ] ) ;
    } ) ;

    test( 'empty, with nothing given' , () =>
    {
        const markup = draw() ;

        expect( attribute( markup , 'value' ) ).toEqual( [ '' , '' ] ) ;
        expect( attribute( markup , 'placeholder' ) ).toEqual( [ 'DD/MM/YYYY HH:MM' , 'DD/MM/YYYY HH:MM' ] ) ;
        expect( markup ).not.toContain( 'aria-label=' ) ;
    } ) ;

    test( 'an end that does not follow the start is an error of the end' , () =>
    {
        expect( draw( { value : { start : END , end : START } } ) ).toContain( 'The end must follow the start' ) ;
        expect( draw( { value : { start : START , end : START } } ) ).toContain( 'The end must follow the start' ) ;
        expect( draw( { value : { start : START , end : null } } ) ).not.toContain( 'The end must follow the start' ) ;
    } ) ;

    test( 'the errors of the group and of each end, the 12-hour time' , () =>
    {
        const markup = draw( { ampm : true , endError : 'Closed' , error : 'Taken' , startError : 'Too soon' , value : { start : START , end : END } } ) ;

        const [ messageId ] = attribute( markup , 'aria-describedby' ) ;

        expect( markup ).toContain( `id="${ messageId }">Taken</p>` ) ;
        expect( markup ).toContain( 'Closed' ) ;
        expect( markup ).toContain( 'Too soon' ) ;
        expect( attribute( markup , 'value' ) ).toEqual( [ '28/12/2026 02:00' , '28/12/2026 03:00' ] ) ;
        expect( markup.match( /Morning or afternoon/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'disabled or read only, there is nothing to clear' , () =>
    {
        for ( const props of [ { disabled : true } , { readOnly : true } ] )
        {
            expect( draw( { ...props , value : { start : START , end : END } } ) ).not.toContain( 'aria-label=' ) ;
        }
    } ) ;

    test( 'its props reach each field' , () =>
    {
        expect( attribute( draw( { endProps : { name : 'to' } , required : true , startProps : { name : 'from' } } ) , 'name' ) ).toEqual( [ 'from' , 'to' ] ) ;
    } ) ;
} ) ;

describe( 'InputDateTimePicker' , () =>
{
    test( 'shows its text without the meridiem, and its placeholder' , () =>
    {
        const markup = renderToStaticMarkup( <InputDateTimePicker ampm useSeconds defaultValue="28/12/2026 02:30:15 PM" /> ) ;

        expect( attribute( markup , 'value' ) ).toEqual( [ '28/12/2026 02:30:15' ] ) ;
        expect( attribute( markup , 'placeholder' ) ).toEqual( [ 'DD/MM/YYYY HH:MM:SS' ] ) ;
    } ) ;
} ) ;
