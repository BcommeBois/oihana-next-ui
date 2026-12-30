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

        expect( html ).toContain( `>${ TITLE }<` ) ;
        expect( classes.length ).toBeGreaterThan( 0 ) ;

        for ( const names of classes )
        {
            expect( names ).toContain( 'whitespace-normal' ) ;
            expect( names ).toContain( 'wrap-anywhere' ) ;
        }
    } ) ;

    test( 'leaves what is before or after the text of a field on one line' , () =>
    {
        const html = renderToStaticMarkup( <Input icon={ <i>€</i> } iconClassName="mark" /> ) ;

        expect( html.match( /class="([^"]*mark[^"]*)"/ )[ 1 ] ).not.toContain( 'whitespace-normal' ) ;
    } ) ;
} ) ;
