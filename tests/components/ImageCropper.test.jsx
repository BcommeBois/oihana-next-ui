import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import imageCropper from '../../src/@locale/components/imageCropper' ;

import CropFields   from '../../src/components/media/cropper/CropFields' ;
import CropFrame    from '../../src/components/media/cropper/CropFrame' ;
import CropToolbar  from '../../src/components/media/cropper/CropToolbar' ;
import useCropState from '../../src/components/media/cropper/useCropState' ;

import ImageCropper      from '../../src/components/media/ImageCropper' ;
import ImageCropperModal from '../../src/components/media/ImageCropperModal' ;

import { CROP_HANDLES } from '../../src/helpers/images/crop/resizeCrop' ;

import { withLocale } from '../support/locale' ;
import { runHook }    from '../support/hook' ;

const labels = imageCropper.fr ;

const render = element => renderToStaticMarkup( withLocale( { components : { imageCropper : labels } } , element ) ) ;

const SIZE = { height : 800 , width : 1200 } ;

const stateOf = options => runHook( () => useCropState( { size : SIZE , ...options } ) ) ;

const rect = ( x , y , width , height ) => ( { height , width , x , y } ) ;

const countOf = ( html , text ) => html.split( text ).length - 1 ;

describe( 'useCropState' , () =>
{
    test( 'the whole image at first, and when it is reset' , () =>
    {
        const state = stateOf() ;

        expect( state.current.whole ).toBe( true ) ;
        expect( state.current.rounded ).toEqual( rect( 0 , 0 , 1200 , 800 ) ) ;

        state.current.pull( CROP_HANDLES.left , { dx : 300 } ) ;
        state.current.mirror() ;

        expect( state.current.whole ).toBe( false ) ;
        expect( state.current.rounded ).toEqual( rect( 0 , 0 , 900 , 800 ) ) ;
        expect( state.current.flip ).toBe( true ) ;

        state.current.reset() ;
        expect( state.current.whole ).toBe( true ) ;
    } ) ;

    test( 'imposed proportions hold through a turn' , () =>
    {
        const state = stateOf( { aspect : 4 / 3 } ) ;

        state.current.turn( true ) ;

        expect( state.current.bounds ).toEqual( { height : 1200 , width : 800 } ) ;
        expect( state.current.rounded.width / state.current.rounded.height ).toBeCloseTo( 4 / 3 , 2 ) ;
    } ) ;

    test( 'a mirrored image turns the way that is asked' , () =>
    {
        const state = stateOf() ;

        state.current.mirror() ;
        state.current.turn( true ) ;
        expect( state.current.rotation ).toBe( 270 ) ;

        state.current.turn( false ) ;
        expect( state.current.rotation ).toBe( 0 ) ;
    } ) ;

    test( 'chosen in the list, then free again' , () =>
    {
        const state = stateOf( { aspect : 1 } ) ;
        expect( state.current.rounded ).toEqual( rect( 200 , 0 , 800 , 800 ) ) ;

        state.current.choose( undefined ) ;
        state.current.place( { width : 500 } ) ;
        expect( state.current.rounded ).toEqual( rect( 200 , 0 , 500 , 800 ) ) ;
    } ) ;

    test( 'opens where it was left, and in the image whatever it is given' , () =>
    {
        const left = { crop : rect( 10 , 20 , 300 , 400 ) , flip : true , rotation : 90 } ;
        const { rotation , rounded } = stateOf( { defaultValue : left } ).current ;

        expect( rotation ).toBe( 90 ) ;
        expect( rounded ).toEqual( left.crop ) ;
        expect( stateOf( { defaultValue : { crop : rect( 5000 , -5 , 9000 , 100 ) } } ).current.rounded ).toEqual( rect( 0 , 0 , 1200 , 100 ) ) ;
    } ) ;
} ) ;

describe( 'ImageCropper' , () =>
{
    test( 'waits for the image, and the dialog holds nothing while it is closed' , () =>
    {
        const html = render( <ImageCropper src="/a.jpg" /> ) ;

        expect( html ).toContain( 'aria-busy="true"' ) ;
        expect( html ).toContain( 'aria-label="Recadrer l’image"' ) ;
        expect( render( <ImageCropperModal src="/a.jpg" /> ) ).not.toContain( 'aria-busy' ) ;
    } ) ;

    test( 'a named button for the frame, each corner and each side' , () =>
    {
        const state = stateOf().current ;
        const html  = render( <CropFrame labels={ labels } scale={ 0.5 } state={ state } /> ) ;

        expect( countOf( html , '<button' ) ).toBe( 9 ) ;
        expect( html ).toContain( 'aria-label="Coin en haut à gauche"' ) ;
        expect( html ).toContain( 'aria-label="Déplacer le cadre avec les flèches"' ) ;

        // No room for the sides.
        expect( countOf( render( <CropFrame labels={ labels } scale={ 0.05 } state={ state } /> ) , '<button' ) ).toBe( 5 ) ;
    } ) ;

    test( 'the bar : its buttons, the proportions when there is a choice, and the size' , () =>
    {
        const bar = props => render( <CropToolbar fieldsId="f" fieldsShown={ false } labels={ labels } state={ stateOf().current } { ...props } /> ) ;

        expect( bar() ).toContain( '1200 × 800 px' ) ;
        expect( bar() ).toContain( 'aria-label="Pivoter à droite"' ) ;
        expect( bar() ).not.toContain( '<select' ) ;
        expect( bar( { aspects : [ {} , { label : '1:1' , value : 1 } ] } ) ).toContain( '<option value="free" selected="">Libre</option>' ) ;
        expect( bar( { show : { showTurn : false } } ) ).not.toContain( 'Pivoter' ) ;
    } ) ;

    test( 'the four numbers' , () =>
    {
        const html = render( <CropFields id="f" labels={ labels } state={ stateOf( { aspect : 1 } ).current } /> ) ;

        expect( countOf( html , 'type="number"' ) ).toBe( 4 ) ;
        expect( html ).toContain( 'Position et taille, en pixels' ) ;
        expect( html ).toContain( 'value="200"' ) ;
    } ) ;
} ) ;
