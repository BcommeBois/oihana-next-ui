import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Checkbox from '../../../src/components/checkboxes/Checkbox' ;
import Toggle   from '../../../src/components/checkboxes/Toggle' ;
import Radio    from '../../../src/components/radios/Radio' ;

import getChoiceLabelClasses , { CHOICE_LABEL_SIZES } from '../../../src/themes/components/choiceLabel' ;

const labelOf = html => html.match( /<label[^>]*class="([^"]*)"/ )?.[ 1 ] ?? '' ;

describe( 'getChoiceLabelClasses' , () =>
{
    test( 'the text size follows the control' , () =>
    {
        expect( CHOICE_LABEL_SIZES ).toEqual( { xs : 'text-xs' , sm : 'text-sm' , md : 'text-sm' , lg : 'text-base' , xl : 'text-lg' } ) ;
        expect( getChoiceLabelClasses( 'lg' ) ).toBe( 'text-base text-base-content whitespace-normal wrap-break-word' ) ;
        expect( getChoiceLabelClasses() ).toBe( 'text-sm text-base-content whitespace-normal wrap-break-word' ) ;
        expect( getChoiceLabelClasses( 'huge' ) ).toBe( 'text-sm text-base-content whitespace-normal wrap-break-word' ) ;
    } ) ;
} ) ;

describe.each( [ [ 'Checkbox' , Checkbox ] , [ 'Toggle' , Toggle ] , [ 'Radio' , Radio ] ] )( '%s label' , ( _name , Choice ) =>
{
    test( 'sized with the control, full ink, wrapping, no dead class' , () =>
    {
        const html  = renderToStaticMarkup( <Choice label="Keep me signed in" size="xs" /> ) ;
        const label = labelOf( html ) ;

        expect( label ).toContain( 'text-xs' ) ;
        expect( label ).toContain( 'text-base-content' ) ;
        expect( label ).toContain( 'whitespace-normal' ) ;
        expect( html ).not.toContain( 'label-text' ) ;
    } ) ;

    test( 'labelClassName has the last word' , () =>
    {
        const label = labelOf( renderToStaticMarkup( <Choice label="Keep me signed in" labelClassName="text-lg text-base-content/80" size="sm" /> ) ) ;

        expect( label ).toContain( 'text-lg' ) ;
        expect( label ).toContain( 'text-base-content/80' ) ;
        expect( label ).not.toContain( 'text-sm' ) ;
        expect( label.split( ' ' ) ).not.toContain( 'text-base-content' ) ;
    } ) ;
} ) ;
