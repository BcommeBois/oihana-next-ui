import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import dates from '../../../src/@locale/components/dates' ;

import InputDate           from '../../../src/components/inputs/InputDate' ;
import InputDatePicker     from '../../../src/components/inputs/InputDatePicker' ;
import InputDateRange      from '../../../src/components/inputs/InputDateRange' ;
import InputDateTimePicker from '../../../src/components/inputs/InputDateTimePicker' ;
import InputDateTimeRange  from '../../../src/components/inputs/InputDateTimeRange' ;

import getDatePlaceholder     from '../../../src/helpers/date/getDatePlaceholder' ;
import getDateTimePlaceholder from '../../../src/helpers/date/getDateTimePlaceholder' ;

import { withLocale } from '../../support/locale' ;

const FRENCH = { components : { dates : dates.fr } } ;

const placeholders = tree => [ ...renderToStaticMarkup( tree ).matchAll( / placeholder="([^"]*)"/g ) ].map( ( [ , text ] ) => text ) ;

const french = tree => placeholders( withLocale( FRENCH , tree ) ) ;

describe( 'getDatePlaceholder' , () =>
{
    const { letters } = dates.fr ;

    test( 'the parts of the mode, with the separator' , () =>
    {
        expect( getDatePlaceholder() ).toBe( 'DD/MM/YYYY' ) ;
        expect( getDatePlaceholder( { mode : 'yyyy/mm/dd' , separator : '-' } ) ).toBe( 'YYYY-MM-DD' ) ;
        expect( getDatePlaceholder( { letters , mode : 'yyyy/mm/dd' , separator : '-' } ) ).toBe( 'AAAA-MM-JJ' ) ;
        expect( getDatePlaceholder( { letters , mode : 'mm/yy' } ) ).toBe( 'MM/AA' ) ;
        expect( getDatePlaceholder( { letters , mode : 'yyyy' } ) ).toBe( 'AAAA' ) ;
    } ) ;

    test( 'a letter left out stays in English' , () => expect( getDatePlaceholder( { letters : { day : 'T' } } ) ).toBe( 'TT/MM/YYYY' ) ) ;

    test( 'a letter that is the one of another part is not read twice' , () =>
        expect( getDatePlaceholder( { letters : { day : 'Y' , month : 'D' , year : 'M' } } ) ).toBe( 'YY/DD/MMMM' ) ) ;

    test( 'with the hour' , () => expect( getDateTimePlaceholder( { letters , separator : '.' , useSeconds : true } ) ).toBe( 'JJ.MM.AAAA HH:MM:SS' ) ) ;
} ) ;

describe( 'the empty date fields' , () =>
{
    test( 'say the shape in the language of the page' , () =>
    {
        expect( french( <InputDate /> ) ).toEqual( [ 'JJ/MM/AAAA' ] ) ;
        expect( french( <InputDatePicker /> ) ).toEqual( [ 'JJ/MM/AAAA' ] ) ;
        expect( french( <InputDateRange dateSeparator="-" /> ) ).toEqual( [ 'JJ-MM-AAAA – JJ-MM-AAAA' ] ) ;
        expect( french( <InputDateTimePicker /> ) ).toEqual( [ 'JJ/MM/AAAA HH:MM' ] ) ;
        expect( french( <InputDateTimeRange /> ) ).toEqual( [ 'JJ/MM/AAAA HH:MM' , 'JJ/MM/AAAA HH:MM' ] ) ;
    } ) ;

    test( 'say it in English without a translation' , () =>
    {
        expect( placeholders( <InputDate /> ) ).toEqual( [ 'DD/MM/YYYY' ] ) ;
        expect( placeholders( withLocale( {} , <InputDateRange /> ) ) ).toEqual( [ 'DD/MM/YYYY – DD/MM/YYYY' ] ) ;
    } ) ;

    test( 'keep the text of the host' , () =>
    {
        expect( french( <InputDate placeholder="When ?" /> ) ).toEqual( [ 'When ?' ] ) ;
        expect( french( <InputDateRange placeholder="When ?" /> ) ).toEqual( [ 'When ?' ] ) ;
        expect( french( <InputDateTimePicker placeholder="When ?" /> ) ).toEqual( [ 'When ?' ] ) ;
        expect( french( <InputDateTimeRange endProps={ { placeholder : 'To' } } startProps={ { placeholder : 'From' } } /> ) ).toEqual( [ 'From' , 'To' ] ) ;
    } ) ;
} ) ;
