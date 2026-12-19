import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import FieldRow   from '../../src/components/tables/FieldRow' ;
import FieldTable from '../../src/components/tables/FieldTable' ;
import YesNoBadge from '../../src/components/tables/YesNoBadge' ;

import yesNoLocale from '../../src/@locale/components/yesNo' ;

const locale = { getLocale : ( path , fallback ) => ( path === 'components.yesNo' ? yesNoLocale.fr : fallback ) } ;

const render = element => renderToStaticMarkup( <LocaleContext value={ locale }>{ element }</LocaleContext> ) ;

const count = ( html , pattern ) => ( html.match( pattern ) ?? [] ).length ;

describe( 'FieldTable' , () =>
{
    test( 'one line per row, the empty ones left out' , () =>
    {
        const html = render(
            <FieldTable
                rows =
                { [
                    { label : 'Title' , value : 'Notes' } ,
                    false ,
                    null ,
                    undefined ,
                    { label : 'Author' , value : 'Ada' } ,
                ] }
            />
        ) ;

        expect( count( html , /<tr/g ) ).toBe( 2 ) ;
        expect( html ).toContain( 'Title' ) ;
        expect( html ).toContain( 'Ada' ) ;
    } ) ;

    test( 'rows first, then the lines written as children' , () =>
    {
        const html = render(
            <FieldTable rows={ [ { label : 'First' , value : 1 } ] }>
                <FieldRow label="Second" value={ 2 } />
            </FieldTable>
        ) ;

        expect( html.indexOf( 'First' ) ).toBeLessThan( html.indexOf( 'Second' ) ) ;
        expect( count( html , /<tr/g ) ).toBe( 2 ) ;
    } ) ;

    test( 'nothing at all without a line' , () =>
    {
        expect( render( <FieldTable rows={ [ false , null ] } /> ) ).toBe( '' ) ;
        expect( render( <FieldTable /> ) ).toBe( '' ) ;
        expect( render( <FieldTable>{ false }</FieldTable> ) ).toBe( '' ) ;
    } ) ;

    test( 'the width of the label column, from the table or the row' , () =>
    {
        expect( render( <FieldTable rows={ [ { label : 'A' , value : 'B' } ] } /> ) ).toContain( 'w-2/5' ) ;
        expect( render( <FieldTable labelWidth="1/3" rows={ [ { label : 'A' , value : 'B' } ] } /> ) ).toContain( 'w-1/3' ) ;
        expect( render( <FieldTable labelWidth="9/10" rows={ [ { label : 'A' , value : 'B' } ] } /> ) ).toContain( 'w-2/5' ) ;
        expect( render( <FieldTable><FieldRow label="A" labelWidth="1/3" value="B" /></FieldTable> ) ).toContain( 'w-1/3' ) ;
    } ) ;

    test( 'a long value wraps, the label stays on top' , () =>
    {
        const html = render( <FieldTable rows={ [ { label : 'A' , value : 'B' , valueClassName : 'tabular-nums' } ] } /> ) ;

        expect( html ).toContain( 'wrap-anywhere' ) ;
        expect( html ).toContain( 'align-top' ) ;
        expect( html ).toContain( 'tabular-nums' ) ;
    } ) ;
} ) ;

describe( 'YesNoBadge' , () =>
{
    test( 'the words of the locale' , () =>
    {
        expect( render( <YesNoBadge value={ true } /> ) ).toContain( 'Oui' ) ;
        expect( render( <YesNoBadge value={ false } /> ) ).toContain( 'Non' ) ;
    } ) ;

    test( 'only true reads yes' , () =>
    {
        expect( render( <YesNoBadge value="true" /> ) ).toContain( 'Non' ) ;
        expect( render( <YesNoBadge value={ 1 } /> ) ).toContain( 'Non' ) ;
        expect( render( <YesNoBadge /> ) ).toContain( 'Non' ) ;
    } ) ;

    test( 'words given win' , () =>
    {
        expect( render( <YesNoBadge no="Out of print" value={ false } /> ) ).toContain( 'Out of print' ) ;
        expect( renderToStaticMarkup( <YesNoBadge value={ true } /> ) ).toContain( 'Yes' ) ;
    } ) ;
} ) ;
