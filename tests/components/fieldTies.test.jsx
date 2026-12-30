import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import I18nInput            from '../../src/components/i18n/I18nInput' ;
import I18nTextArea         from '../../src/components/i18n/I18nTextArea' ;
import I18nTextAreaMarkdown from '../../src/components/i18n/I18nTextAreaMarkdown' ;

import Progress    from '../../src/components/progress/Progress' ;
import RadioGroup  from '../../src/components/radios/RadioGroup' ;
import DualRange   from '../../src/components/ranges/DualRange' ;
import SingleRange from '../../src/components/ranges/SingleRange' ;
import Select      from '../../src/components/selects/Select' ;

import { withLocale } from '../support/locale' ;

const render = element => renderToStaticMarkup( withLocale( {} , element ) ) ;

describe.each( [ [ 'Select' , Select , 'select' ] , [ 'SingleRange' , SingleRange , 'input' ] , [ 'DualRange' , DualRange , 'input' ] , [ 'Progress' , Progress , 'progress' ] , [ 'I18nInput' , I18nInput , 'input' ] , [ 'I18nTextArea' , I18nTextArea , 'textarea' ] , [ 'I18nTextAreaMarkdown' , I18nTextAreaMarkdown , 'textarea' ] ] )( '%s' , ( _ , Field , tag ) =>
{
    const fieldOf = html => new RegExp( `<${ tag }[^>]*>` ).exec( html )[ 0 ] ;

    test( 'is tied to its title, with an `id` or not' , () =>
    {
        const html = render( <Field label="Size" /> ) ;

        expect( fieldOf( html ) ).toContain( ` id="${ /<label[^>]* for="([^"]+)"/.exec( html )[ 1 ] }"` ) ;

        const given = render( <Field id="size" label="Size" /> ) ;

        expect( given ).toContain( 'for="size"' ) ;
        expect( fieldOf( given ) ).toContain( ' id="size"' ) ;
    } ) ;

    test( 'is tied to its help or its error, when there is one' , () =>
    {
        for ( const props of [ { helper : 'Words' } , { error : 'Words' , helper : 'Help' } ] )
        {
            const html = render( <Field label="Size" { ...props } /> ) ;

            const [ , id ] = /aria-describedby="([^"]+)"/.exec( fieldOf( html ) ) ;

            expect( html ).toMatch( new RegExp( `<p[^>]* id="${ id }"[^>]*>Words</p>|<p id="${ id }"[^>]*>Words</p>` ) ) ;
        }

        expect( render( <Field label="Size" /> ) ).not.toContain( 'aria-describedby' ) ;
    } ) ;
} ) ;

test( 'a RadioGroup has the name of its title, and its help' , () =>
{
    const html = render( <RadioGroup error="Words" label="Size" name="size" options={ [ { label : 'S' , value : 's' } ] } /> ) ;

    const [ , help , name ] = /<div aria-describedby="([^"]+)" aria-labelledby="([^"]+)"[^>]* role="radiogroup"/.exec( html ) ;

    expect( html ).toContain( `<p id="${ help }"` ) ;
    expect( html ).toMatch( new RegExp( `<span[^>]* id="${ name }"` ) ) ;

    expect( render( <RadioGroup helper="Words" legend="Size" name="size" options={ [] } useFieldset /> ) ).toMatch( /<fieldset aria-describedby="[^"]+"/ ) ;
} ) ;
