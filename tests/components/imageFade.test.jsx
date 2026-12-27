import '../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import InitialsAvatar from '../../src/components/avatars/InitialsAvatar' ;
import FilterMark     from '../../src/components/filters/FilterMark' ;
import IconArrival    from '../../src/components/icons/IconArrival' ;
import IconDrawing    from '../../src/components/icons/IconDrawing' ;
import IconTile       from '../../src/components/icons/IconTile' ;
import Picture        from '../../src/components/images/Picture' ;
import LinkCard       from '../../src/components/links/LinkCard' ;

import ThemesContext from '../../src/contexts/themes/context' ;

import { getImageFadeClassNames } from '../../src/themes/components/imageFade' ;
import imageFade from '../../src/themes/helpers/imageFade' ;

import { findElement , runHook } from '../support/hook' ;

const SRC = '/icons/house.svg' ;

const html = element => renderToStaticMarkup( <ThemesContext value={ { isDark : false } }>{ element }</ThemesContext> ) ;

const drawingOf = props => IconDrawing( { className : 'size-5' , src : SRC , ...props } ) ;

/** The fade asked of the first element of a type in a tree. */
const passed = ( tree , type , name = 'fade' ) => findElement( tree , node => node.type === type ).props[ name ] ;

describe( 'IconDrawing' , () =>
{
    test( 'asks nothing of the browser without fade nor fallback' , () =>
    {
        expect( drawingOf().type ).toBe( 'span' ) ;
        expect( drawingOf( { fade : true } ).type ).toBe( IconArrival ) ;
        expect( drawingOf( { fallback : '?' } ).type ).toBe( IconArrival ) ;
    } ) ;

    test( 'the page of the server shows the same drawing : it stays without JavaScript' , () =>
    {
        expect( html( drawingOf( { fade : true , fallback : '?' } ) ) ).toBe( html( drawingOf() ) ) ;
    } ) ;

    describe( 'as its file goes' , () =>
    {
        const now  = performance.now ;
        const real = globalThis.Image ;

        let clock = 0 ;
        let image ;
        let rank  = 0 ;

        beforeEach( () =>
        {
            clock            = 0 ;
            performance.now  = () => clock ;
            globalThis.Image = class { constructor() { image = this ; } } ;
        } ) ;

        afterEach( () =>
        {
            performance.now  = now ;
            globalThis.Image = real ;
        } ) ;

        const show = props =>
        {
            const element = drawingOf( { src : `/fade-${ rank++ }.svg` , ...props } ) ;

            return runHook( () => IconArrival( element.props ) ) ;
        } ;

        test( 'is hidden, then fades in, then lets go of the transition' , () =>
        {
            const hook = show( { fade : true } ) ;

            expect( hook.current.props.className ).toContain( 'opacity-0' ) ;

            clock = 500 ;
            image.onload() ;

            expect( hook.current.props.className ).toContain( 'transition-opacity' ) ;
            expect( hook.current.props.className ).not.toContain( 'opacity-0' ) ;

            hook.current.props.onTransitionEnd() ;
            expect( hook.current.props.className ).not.toContain( 'transition-opacity' ) ;
        } ) ;

        test( 'the fallback comes after the failure, never before, in a box of the same size' , () =>
        {
            const hook = show( { fallback : '?' , style : { color : 'red' } } ) ;

            expect( hook.current.props.children ).toBeUndefined() ;
            expect( hook.current.props.className ).not.toContain( 'opacity-0' ) ;

            image.onerror() ;

            const { children , className , style } = hook.current.props ;

            expect( children ).toBe( '?' ) ;
            expect( className ).toContain( 'size-5' ) ;
            expect( className ).not.toContain( 'bg-current' ) ;
            expect( style ).toEqual( { color : 'red' } ) ;
        } ) ;
    } ) ;
} ) ;

describe( 'Picture' , () =>
{
    const photo = props => html( <Picture alt="" height={ 40 } src="/photo.png" width={ 40 } { ...props } /> ) ;

    test( 'has its loader, and none with fade' , () =>
    {
        expect( photo() ).toContain( 'loading-spinner' ) ;
        expect( photo( { fade : true } ) ).not.toContain( 'loading-spinner' ) ;
    } ) ;

    test( 'with fade, the page of the server is the one without a loader' , () =>
    {
        expect( photo( { fade : true } ) ).toBe( photo( { showLoading : false } ) ) ;
    } ) ;
} ) ;

describe( 'the option reaches the image' , () =>
{
    test( 'of a tile and of a filter' , () =>
    {
        const tile = IconTile( { fade : true , fallback : '?' , src : SRC } ) ;

        expect( passed( tile , IconDrawing ) ).toBe( true ) ;
        expect( passed( tile , IconDrawing , 'fallback' ) ).toBe( '?' ) ;
        expect( FilterMark( { iconProps : { fade : true } , iconSrc : SRC } ).props.fade ).toBe( true ) ;
    } ) ;

    test( 'of an avatar and of a card, in its two shapes' , () =>
    {
        expect( passed( InitialsAvatar( { fade : true , name : 'A' , src : '/a.png' } ) , Picture ) ).toBe( true ) ;

        for ( const display of [ 'flex' , 'grid' ] )
        {
            const card = fade => html( <LinkCard display={ display } imageFade={ fade } imageUrl="/a.png" title="A" /> ) ;

            expect( card( false ) ).toContain( 'loading-spinner' ) ;
            expect( card( true ) ).not.toContain( 'loading-spinner' ) ;
        }
    } ) ;
} ) ;

describe( 'the duration' , () =>
{
    test( 'is a CSS variable, 0 to turn the fades off' , () =>
    {
        expect( imageFade() ).toEqual( { '--image-fade' : '0ms' } ) ;
        expect( imageFade( 350 ) ).toEqual( { '--image-fade' : '350ms' } ) ;
        expect( getImageFadeClassNames( 'arrived' ) ).toContain( 'duration-[var(--image-fade,200ms)]' ) ;
        expect( getImageFadeClassNames( 'arrived' ) ).toContain( 'motion-reduce:transition-none' ) ;
    } ) ;

    test( 'an image that was there, or of which nothing is known, is simply shown' , () =>
    {
        for ( const status of [ null , 'failed' , 'ready' ] )
        {
            expect( getImageFadeClassNames( status ) ).toBeUndefined() ;
        }
    } ) ;
} ) ;
