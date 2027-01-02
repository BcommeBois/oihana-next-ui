import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Checkbox     from '../../src/components/checkboxes/Checkbox' ;
import Toggle       from '../../src/components/checkboxes/Toggle' ;
import ChoiceTiles  from '../../src/components/choices/ChoiceTiles' ;
import InputTags    from '../../src/components/inputs/InputTags' ;
import AudioRecorder from '../../src/components/media/AudioRecorder' ;
import FileDropzone from '../../src/components/media/FileDropzone' ;
import PhotoCapture from '../../src/components/media/PhotoCapture' ;
import Radio        from '../../src/components/radios/Radio' ;
import RadioGroup   from '../../src/components/radios/RadioGroup' ;
import DualRange    from '../../src/components/ranges/DualRange' ;
import SingleRange  from '../../src/components/ranges/SingleRange' ;
import Select       from '../../src/components/selects/Select' ;

import joinIds from '../../src/components/helpers/joinIds' ;

import { withLocale } from '../support/locale' ;

const OPTIONS = [ { label : 'One' , value : 'one' } , { label : 'Two' , value : 'two' } ] ;

const render = ( Field , props ) => renderToStaticMarkup( withLocale( {} , <Field { ...props } /> ) ) ;

const tagsOf = ( html , tag ) => html.match( new RegExp( `<${ tag }\\b[^>]*>` , 'g' ) ) ?? [] ;

const attribute = ( tag , name ) => new RegExp( ` ${ name }="([^"]*)"` ).exec( tag )?.[ 1 ] ;

/** The texts a tag is described by. */
const wordsOf = ( html , tag ) => ( attribute( tag , 'aria-describedby' ) ?? '' ).split( ' ' ).filter( Boolean ).map( id =>
{
    const element = new RegExp( `<(\\w+)[^>]* id="${ id }"[^>]*>(.*?)</\\1>` ).exec( html ) ;

    return element?.[ 2 ].replace( /<[^>]*>/g , '' ) ;
} ) ;

const FIELDS =
[
    { Field : Checkbox    , invalid : true  , name : 'Checkbox'                     , tag : 'input' } ,
    { Field : Toggle      , invalid : true  , name : 'Toggle'                       , tag : 'input' } ,
    { Field : Radio       , invalid : false , name : 'Radio, which does not take it' , tag : 'input' } ,
    { Field : Select      , invalid : true  , name : 'Select'                       , tag : 'select' } ,
    { Field : SingleRange , invalid : true  , name : 'SingleRange'                  , tag : 'input' } ,
    { Field : DualRange   , invalid : true  , name : 'DualRange'                    , tag : 'input' } ,
    { Field : RadioGroup  , invalid : true  , name : 'RadioGroup'                   , props : { name : 'n' , options : OPTIONS } , tag : 'div role="radiogroup"' , find : html => tagsOf( html , 'div' ).filter( tag => tag.includes( 'role="radiogroup"' ) ) } ,
    { Field : RadioGroup  , invalid : true  , name : 'RadioGroup, in a fieldset'    , props : { name : 'n' , options : OPTIONS , useFieldset : true } , tag : 'fieldset' } ,
    { Field : ChoiceTiles , invalid : true  , name : 'ChoiceTiles'                  , props : { options : OPTIONS } , find : html => tagsOf( html , 'div' ).slice( 0 , 1 ) } ,
    { Field : FileDropzone , invalid : false , name : 'FileDropzone, a button'      , find : html => tagsOf( html , 'button' ).slice( 0 , 1 ) } ,
    { Field : AudioRecorder , invalid : false , name : 'AudioRecorder, a group'     , find : html => tagsOf( html , 'div' ).slice( 0 , 1 ) } ,
    { Field : PhotoCapture  , invalid : false , name : 'PhotoCapture, a group'      , find : html => tagsOf( html , 'div' ).slice( 0 , 1 ) } ,
] ;

describe.each( FIELDS )( '$name' , ( { Field , find , invalid , props , tag } ) =>
{
    const fieldsOf = html => find ? find( html ) : tagsOf( html , tag ) ;

    test( 'is read with its error, and told wrong where the role takes it' , () =>
    {
        const html   = render( Field , { ...props , error : 'Words' } ) ;
        const fields = fieldsOf( html ) ;

        expect( fields.length ).toBeGreaterThan( 0 ) ;

        for ( const field of fields )
        {
            expect( wordsOf( html , field ) ).toEqual( [ 'Words' ] ) ;
            expect( attribute( field , 'aria-invalid' ) ).toBe( invalid ? 'true' : undefined ) ;
        }
    } ) ;

    test( 'is read with its help, and not told wrong' , () =>
    {
        const html = render( Field , { ...props , helper : 'Help' } ) ;

        for ( const field of fieldsOf( html ) )
        {
            expect( wordsOf( html , field ) ).toEqual( [ 'Help' ] ) ;
            expect( attribute( field , 'aria-invalid' ) ).toBeUndefined() ;
        }
    } ) ;

    test( 'names nothing that is not there' , () =>
    {
        expect( fieldsOf( render( Field , props ) ).join() ).not.toMatch( /aria-(describedby|invalid)/ ) ;
    } ) ;
} ) ;

test.each( [ [ 'Checkbox' , Checkbox ] , [ 'Toggle' , Toggle ] , [ 'Radio' , Radio ] ] )( '%s keeps the description it is given' , ( _ , Field ) =>
{
    const described = props => attribute( tagsOf( render( Field , { 'aria-describedby' : 'terms' , ...props } ) , 'input' )[ 0 ] , 'aria-describedby' ).split( ' ' ) ;

    expect( described() ).toEqual( [ 'terms' ] ) ;
    expect( described( { error : 'Words' } ) ).toHaveLength( 2 ) ;
    expect( described( { error : 'Words' } )[ 0 ] ).toBe( 'terms' ) ;
} ) ;

test( 'among several answers, each box of `ChoiceTiles` is told wrong, and not their group' , () =>
{
    const html = render( ChoiceTiles , { error : 'Words' , multiple : true , options : OPTIONS , value : [] } ) ;

    expect( attribute( tagsOf( html , 'div' )[ 0 ] , 'aria-invalid' ) ).toBeUndefined() ;
    expect( tagsOf( html , 'input' ).map( input => attribute( input , 'aria-invalid' ) ) ).toEqual( [ 'true' , 'true' ] ) ;
} ) ;

test( '`InputTags` tells its own through its field' , () =>
{
    const html = render( InputTags , { error : 'Words' , value : [] } ) ;

    expect( attribute( tagsOf( html , 'input' )[ 0 ] , 'aria-invalid' ) ).toBe( 'true' ) ;
    expect( wordsOf( html , tagsOf( html , 'input' )[ 0 ] ) ).toEqual( [ 'Words' ] ) ;
} ) ;

test( '`joinIds` leaves out what is missing' , () =>
{
    expect( joinIds( 'a' , false , undefined , '' , 'b' ) ).toBe( 'a b' ) ;
    expect( joinIds( null , false ) ).toBeUndefined() ;
} ) ;
