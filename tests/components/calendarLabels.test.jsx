import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import calendar from '../../src/@locale/components/calendar' ;
import picker   from '../../src/@locale/components/picker' ;

import Calendar        from '../../src/components/dates/Calendar' ;
import MonthPicker     from '../../src/components/dates/MonthPicker' ;
import MonthYearPicker from '../../src/components/dates/MonthYearPicker' ;
import YearPicker      from '../../src/components/dates/YearPicker' ;
import TimeColumns     from '../../src/components/times/TimeColumns' ;

import { withLocale } from '../support/locale' ;

const FRENCH = { components : { calendar : calendar.fr , picker : picker.fr } } ;

const render = ( node , bundle = {} ) => renderToStaticMarkup( withLocale( bundle , node ) ) ;

const keys = value => Object.entries( value ).flatMap( ( [ key , child ] ) => ( typeof child === 'string' ? key : keys( child ).map( name => `${ key }.${ name }` ) ) ).sort() ;

describe( 'labels of the calendar and of the hours' , () =>
{
    test( 'both languages say the same things' , () =>
    {
        expect( keys( calendar.fr ) ).toEqual( keys( calendar.en ) ) ;
        expect( keys( picker.fr ) ).toEqual( keys( picker.en ) ) ;
    } ) ;

    test( 'the arrows and the default shortcuts follow the locale' , () =>
    {
        const markup = render( <Calendar shortcuts /> , FRENCH ) ;

        expect( markup ).toContain( 'aria-label="Mois précédent"' ) ;
        expect( markup ).toContain( 'aria-label="Mois suivant"' ) ;
        expect( markup ).toContain( 'Demain' ) ;
        expect( markup ).not.toContain( 'Tomorrow' ) ;

        expect( render( <Calendar mode="range" shortcuts /> , FRENCH ) ).toContain( '30 derniers jours' ) ;
    } ) ;

    test( 'the grids too' , () =>
    {
        expect( render( <MonthPicker /> , FRENCH ) ).toContain( 'aria-label="Choisir un mois"' ) ;

        const years = render( <YearPicker /> , FRENCH ) ;
        expect( years ).toContain( 'aria-label="Choisir une année"' ) ;
        expect( years ).toContain( 'aria-label="Années précédentes"' ) ;

        const months = render( <MonthYearPicker /> , FRENCH ) ;
        expect( months ).toContain( 'aria-label="Choisir un mois et une année"' ) ;
        expect( months ).toContain( 'aria-label="Année suivante"' ) ;
    } ) ;

    test( 'the titles of the hours follow the locale, and `labels` wins' , () =>
    {
        expect( render( <TimeColumns /> , FRENCH ) ).toContain( '>H<' ) ;
        expect( render( <TimeColumns labels={ { hour : 'Heures' } } /> , FRENCH ) ).toContain( '>Heures<' ) ;
    } ) ;

    test( 'English without a locale, and a name of one’s own wins' , () =>
    {
        const markup = render( <Calendar shortcuts /> ) ;

        expect( markup ).toContain( 'aria-label="Next month"' ) ;
        expect( markup ).toContain( 'Yesterday' ) ;
        expect( renderToStaticMarkup( <TimeColumns /> ) ).toContain( '>Hr<' ) ;
        expect( render( <YearPicker ariaLabel="Vintage" /> , FRENCH ) ).toContain( 'aria-label="Vintage"' ) ;
    } ) ;
} ) ;
