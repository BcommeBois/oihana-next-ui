import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import I18nInput            from '../../src/components/i18n/I18nInput' ;
import I18nTextArea         from '../../src/components/i18n/I18nTextArea' ;
import I18nTextAreaMarkdown from '../../src/components/i18n/I18nTextAreaMarkdown' ;
import FileInput            from '../../src/components/inputs/FileInput' ;
import Input                from '../../src/components/inputs/Input' ;
import InputPin             from '../../src/components/inputs/InputPin' ;
import SignaturePad         from '../../src/components/inputs/SignaturePad' ;
import TextArea             from '../../src/components/inputs/TextArea' ;
import TextAreaCode         from '../../src/components/inputs/TextAreaCode' ;
import TextAreaMarkdown     from '../../src/components/inputs/TextAreaMarkdown' ;
import FieldTitle           from '../../src/components/labels/FieldTitle' ;
import AudioRecorder        from '../../src/components/media/AudioRecorder' ;
import FileDropzone         from '../../src/components/media/FileDropzone' ;
import PhotoCapture         from '../../src/components/media/PhotoCapture' ;
import RadioFilter          from '../../src/components/radios/RadioFilter' ;
import RadioGroup           from '../../src/components/radios/RadioGroup' ;
import Select               from '../../src/components/selects/Select' ;

import LangContext from '../../src/contexts/lang/context' ;

const FIELDS = { AudioRecorder , FileDropzone , FileInput , I18nInput , I18nTextArea , I18nTextAreaMarkdown , Input , InputPin , PhotoCapture , RadioFilter , RadioGroup , Select , SignaturePad , TextArea , TextAreaCode , TextAreaMarkdown } ;

const TITLE = 'A long title' ;

describe( 'the title of a field' , () =>
{
    test.each( Object.entries( FIELDS ) )( 'wraps in %s' , ( _name , Field ) =>
    {
        const html = renderToStaticMarkup
        (
            <LangContext value={ { lang : 'fr' , languages : [ 'fr' ] , setLang : () => {} } }>
                <Field label={ TITLE } languages={ [ 'fr' ] } options={ [] } />
            </LangContext>
        ) ;

        const classes = [ ...html.matchAll( /<(?:label|span)[^>]*class="(label[^"]*)"/g ) ].map( ( [ , names ] ) => names ) ;

        // Held in an element, a word longer than the field wraps.
        expect( html ).toContain( `<span data-text="">${ TITLE }</span>` ) ;
        expect( classes.length ).toBeGreaterThan( 0 ) ;

        for ( const names of classes )
        {
            expect( names ).toContain( 'whitespace-normal' ) ;
            expect( names ).toContain( 'wrap-break-word' ) ;
            expect( names ).toContain( ':is(img,svg)]:shrink-0' ) ;
            expect( names ).toContain( '[data-text]]:min-w-0' ) ;
        }
    } ) ;

    test( 'holds each text that is beside an element' , () =>
    {
        const inside = title => renderToStaticMarkup( <FieldTitle>{ title }</FieldTitle> ).replace( /^<label[^>]*>|<\/label>$/g , '' ) ;

        expect( inside( <><i>€</i>Price</> ) ).toBe( '<i>€</i><span data-text="">Price</span>' ) ;

        // One text for the reader, though React has three. Spaces between two elements are nothing.
        expect( inside( <>Photos ({ 3 }) <i>*</i> <b>+</b></> ) ).toBe( '<span data-text="">Photos (3) </span><i>*</i><b>+</b>' ) ;

        // A space that does not break is drawn.
        expect( inside( <><i>a</i>{ '\u00a0' }<i>b</i></> ) ).toContain( 'data-text' ) ;

        expect( inside( <i>Price</i> ) ).toBe( '<i>Price</i>' ) ;
        expect( inside( [ false , 'Price' , null ] ) ).toBe( '<span data-text="">Price</span>' ) ;
    } ) ;

    test( 'lets a long word wrap beside a star or a badge, and no other' , () =>
    {
        const isBroken = text => renderToStaticMarkup( <FieldTitle>{ text }<b>*</b></FieldTitle> ).includes( 'min-w-16' ) ;

        expect( isBroken( 'Adresse électronique' ) ).toBe( false ) ;
        expect( isBroken( 'Le anticonstitutionnellement' ) ).toBe( true ) ;
        expect( isBroken( 'Saint-Germain-en-Laye' ) ).toBe( false ) ;

        // What is beside it gives its room first, an icon apart.
        expect( renderToStaticMarkup( <FieldTitle>Anticonstitutionnellement<b>*</b></FieldTitle> ) ).toContain( ':shrink-[99]' ) ;
        expect( renderToStaticMarkup( <FieldTitle>Adresse<b>*</b></FieldTitle> ) ).not.toContain( ':shrink-[99]' ) ;
    } ) ;

    test( 'a long word alone wraps, rather than widening a field in a row' , () =>
    {
        const draw = text => renderToStaticMarkup( <FieldTitle>{ text }</FieldTitle> ) ;

        expect( draw( 'Anticonstitutionnellement' ) ).toContain( '<span class="min-w-16! wrap-anywhere" data-text="">' ) ;
        expect( draw( 'Anticonstitutionnellement' ) ).not.toContain( ':shrink-[99]' ) ;
        expect( draw( 'Adresse électronique' ) ).toContain( '<span data-text="">' ) ;
    } ) ;

    test( 'sends a badge under the title when it has no room beside it' , () =>
    {
        expect( renderToStaticMarkup( <FieldTitle>Name <b className="badge">New</b></FieldTitle> ) ).toContain( ':has(&gt;.badge)]:flex-wrap' ) ;
    } ) ;

    test( 'leaves what is before or after the text of a field on one line' , () =>
    {
        const html = renderToStaticMarkup( <Input icon={ <i>€</i> } iconClassName="mark" /> ) ;

        expect( html.match( /class="([^"]*mark[^"]*)"/ )[ 1 ] ).not.toContain( 'whitespace-normal' ) ;
    } ) ;
} ) ;
