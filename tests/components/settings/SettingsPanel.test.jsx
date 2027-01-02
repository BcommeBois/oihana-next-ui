import '../../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ChoiceTiles       from '../../../src/components/choices/ChoiceTiles' ;
import SegmentedControl  from '../../../src/components/SegmentedControl' ;
import Toggle            from '../../../src/components/checkboxes/Toggle' ;
import SettingsContext   from '../../../src/components/settings/context' ;
import ContrastSetting   from '../../../src/components/settings/ContrastSetting' ;
import FontSetting       from '../../../src/components/settings/FontSetting' ;
import FullscreenSetting from '../../../src/components/settings/FullscreenSetting' ;
import LangSetting       from '../../../src/components/settings/LangSetting' ;
import MotionSetting     from '../../../src/components/settings/MotionSetting' ;
import SettingRow        from '../../../src/components/settings/SettingRow' ;
import SettingsPanel     from '../../../src/components/settings/SettingsPanel' ;
import SoundSetting      from '../../../src/components/settings/SoundSetting' ;
import SpacingSetting    from '../../../src/components/settings/SpacingSetting' ;
import TextSizeSetting   from '../../../src/components/settings/TextSizeSetting' ;
import ThemeSetting      from '../../../src/components/settings/ThemeSetting' ;

import DisplayContext    from '../../../src/contexts/display/context' ;
import FeedbackContext   from '../../../src/contexts/feedback/context' ;
import FullscreenContext from '../../../src/contexts/fullscreen/context' ;
import LangContext       from '../../../src/contexts/lang/context' ;
import ThemesContext     from '../../../src/contexts/themes/context' ;

import { findElement , runHook } from '../../support/hook' ;
import { withLocale }            from '../../support/locale' ;

const nothing = () => {} ;

const display    = { canCalm : true , canChangeFont : true , canSpace : true , contrast : 'normal' , contrasts : [ 'system' , 'normal' , 'more' ] , isCalm : false , isCalmByDevice : false , isContrasted : false , levels : [ 100 , 150 ] , reset : nothing , scale : 1.5 , setCalm : nothing , setContrast : nothing , setText : nothing , text : 150 } ;
const feedback   = { setSound : nothing , sound : true } ;
const fullscreen = { isFullscreen : false , toggleFullscreen : nothing } ;
const lang       = { lang : 'fr' , languages : [ 'fr' , 'en' ] , setLang : nothing } ;
const themes     = { setTheme : nothing , theme : 'dark' } ;

const draw = ( element , { locale = {} , ...values } = {} ) =>
{
    const all = { display , feedback , fullscreen , lang , themes , ...values } ;

    return renderToStaticMarkup( withLocale( locale ,
        <ThemesContext value={ all.themes }>
            <LangContext value={ all.lang }>
                <FullscreenContext value={ all.fullscreen }>
                    <FeedbackContext value={ all.feedback }>
                        { all.display ? <DisplayContext value={ all.display }>{ element }</DisplayContext> : element }
                    </FeedbackContext>
                </FullscreenContext>
            </LangContext>
        </ThemesContext>
    ) ) ;
} ;

/** The element a setting draws, with what its contexts give. */
const partOf = ( Setting , type , contexts ) =>
{
    const { current , unmount } = runHook( () => Setting( {} ) , new Map( contexts ) ) ;

    unmount() ;

    return findElement( current , element => element.type === type ) ;
} ;

const globals = { document : globalThis.document } ;

/** A browser where a page goes full screen, or not. */
const browser = fullscreenEnabled =>
{
    globalThis.document = { documentElement : { requestFullscreen : nothing } , fullscreenEnabled } ;
} ;

afterEach( () =>
{
    if ( globals.document === undefined )
    {
        delete globalThis.document ;
    }
    else
    {
        globalThis.document = globals.document ;
    }
} ) ;

describe( 'SettingsPanel' , () =>
{
    test( 'holds the settings of the library, in English when nothing names them' , () =>
    {
        const html = draw( <SettingsPanel /> ) ;

        const places = [ 'Sound' , 'aria-label="Theme"' , 'Contrast' , 'Size of the texts' , 'More space in the texts' , 'Easier-to-read font' , 'Less motion' , 'Language' ].map( text => html.indexOf( text ) ) ;

        expect( places ).not.toContain( -1 ) ;
        expect( places ).toEqual( [ ...places ].sort( ( a , b ) => a - b ) ) ;
        expect( html ).not.toContain( '<h2' ) ;
    } ) ;

    test( 'reads its texts in the application, one by one' , () =>
    {
        const html = draw( <SettingsPanel title="Réglages" /> , { locale : { components : { settings : { sound : 'Son' } } } } ) ;

        expect( html ).toMatch( /<h2[^>]*>Réglages<\/h2>/ ) ;
        expect( html ).toContain( 'Son' ) ;
        expect( html ).toContain( 'aria-label="Theme"' ) ;
    } ) ;

    test( 'with children, holds them and nothing else' , () =>
    {
        const html = draw( <SettingsPanel><ThemeSetting /><SettingRow label="Dense rows" onChange={ nothing } /></SettingsPanel> ) ;

        expect( html ).toContain( 'Dense rows' ) ;
        expect( html ).toContain( 'aria-label="Theme"' ) ;
        expect( html ).not.toContain( 'Sound' ) ;
        expect( html ).not.toContain( '<fieldset' ) ;
    } ) ;

    test( 'a setting that cannot be changed leaves nothing, not even an empty box' , () =>
    {
        const html = draw( <SettingsPanel><SoundSetting /><ContrastSetting /><TextSizeSetting /><SpacingSetting /><FontSetting /><MotionSetting /><LangSetting /><FullscreenSetting /></SettingsPanel> , { display : null , feedback : null , lang : { ...lang , languages : [ 'fr' ] } } ) ;

        expect( html ).toMatch( /^<div[^>]*><div[^>]*><\/div><\/div>$/ ) ;
    } ) ;
} ) ;

describe( 'the settings' , () =>
{
    test( 'the theme, in three tiles' , () =>
    {
        const chosen = [] ;
        const html   = draw( <ThemeSetting /> ) ;

        expect( html.match( /type="radio"/g ) ).toHaveLength( 3 ) ;
        expect( html ).toMatch( /<input(?=[^>]*value="dark")(?=[^>]*checked="")/ ) ;

        partOf( ThemeSetting , ChoiceTiles , [ [ ThemesContext , { ...themes , setTheme : value => chosen.push( value ) } ] ] ).props.onChange( 'light' ) ;

        expect( chosen ).toEqual( [ 'light' ] ) ;
    } ) ;

    test( 'less motion, on and out of reach when the device asks' , () =>
    {
        const chosen = [] ;

        const row = values => partOf( MotionSetting , SettingRow , [ [ DisplayContext , { ...display , setCalm : value => chosen.push( value ) , ...values } ] ] ).props ;

        expect( row() ).toMatchObject( { checked : false , disabled : false , helper : undefined } ) ;
        expect( row( { isCalm : true , isCalmByDevice : true } ) ).toMatchObject( { checked : true , disabled : true , helper : 'Asked for by the device' } ) ;

        row().onChange( true ) ;

        expect( chosen ).toEqual( [ true ] ) ;
        expect( draw( <MotionSetting /> , { display : { ...display , canCalm : false } } ) ).toBe( '' ) ;
    } ) ;

    test( 'more space and another font, each one when the application offers it' , () =>
    {
        const chosen = [] ;

        const row = ( Setting , values ) => partOf( Setting , SettingRow , [ [ DisplayContext , { ...display , ...values } ] ] )?.props ;

        row( SpacingSetting , { setSpaced   : value => chosen.push( [ 'space' , value ] ) } ).onChange( true ) ;
        row( FontSetting    , { setReadable : value => chosen.push( [ 'font'  , value ] ) } ).onChange( true ) ;

        expect( chosen ).toEqual( [ [ 'space' , true ] , [ 'font' , true ] ] ) ;
        expect( row( SpacingSetting , { isSpaced : true } ).checked ).toBe( true ) ;
        expect( row( FontSetting , { isReadable : true } ).checked ).toBe( true ) ;
        expect( [ row( SpacingSetting , { canSpace : false } ) , row( FontSetting , { canChangeFont : false } ) ].filter( Boolean ) ).toEqual( [] ) ;
    } ) ;

    test( 'the contrast' , () =>
    {
        const chosen = [] ;

        const control = partOf( ContrastSetting , SegmentedControl , [ [ DisplayContext , { ...display , setContrast : value => chosen.push( value ) } ] ] ) ;

        expect( control.props.items ).toEqual( [ { key : 'system' , label : 'Auto' } , { key : 'normal' , label : 'Normal' } , { key : 'more' , label : 'More' } ] ) ;
        expect( control.props.value ).toBe( 'normal' ) ;

        control.props.onChange( 'more' ) ;

        expect( chosen ).toEqual( [ 'more' ] ) ;
    } ) ;

    test( 'the contrast is not there when the application does not offer it' , () =>
    {
        expect( partOf( ContrastSetting , SegmentedControl , [ [ DisplayContext , { ...display , contrasts : [] } ] ] ) ).toBeNull() ;
    } ) ;

    test( 'the size of the texts' , () =>
    {
        const chosen = [] ;

        expect( draw( <TextSizeSetting /> ) ).toMatch( /role="group"/ ) ;

        const control = partOf( TextSizeSetting , SegmentedControl , [ [ DisplayContext , { ...display , setText : value => chosen.push( value ) } ] ] ) ;

        expect( control.props.items.map( ( { key } ) => key ) ).toEqual( [ 100 , 150 ] ) ;
        expect( control.props.value ).toBe( 150 ) ;

        control.props.onChange( 100 ) ;

        expect( chosen ).toEqual( [ 100 ] ) ;
    } ) ;

    test( 'the language, each one named in its own' , () =>
    {
        const chosen = [] ;
        const html   = draw( <LangSetting /> ) ;

        expect( html ).toMatch( /<button aria-pressed="true"[^>]*lang="fr"/ ) ;
        expect( html ).toMatch( /<button aria-pressed="false"[^>]*lang="en"/ ) ;
        expect( html ).toContain( 'français' ) ;
        expect( html ).toContain( 'English' ) ;

        const contexts = new Map( [ [ LangContext , { ...lang , setLang : code => chosen.push( code ) } ] ] ) ;
        const hook     = runHook( () => LangSetting( {} ) , contexts ) ;

        findElement( hook.current , ( { props , type } ) => type === 'button' && props.lang === 'en' ).props.onClick() ;
        hook.unmount() ;

        expect( chosen ).toEqual( [ 'en' ] ) ;
    } ) ;

    test( 'the sound' , () =>
    {
        const chosen = [] ;
        const row    = partOf( SoundSetting , SettingRow , [ [ FeedbackContext , { ...feedback , setSound : value => chosen.push( value ) } ] ] ) ;

        expect( row.props.checked ).toBe( true ) ;

        row.props.onChange( false ) ;

        expect( chosen ).toEqual( [ false ] ) ;
    } ) ;

    test( 'full screen closes what holds the panel first' , () =>
    {
        browser( true ) ;

        const calls    = [] ;
        const contexts = panel =>
        [
            [ FullscreenContext , { ...fullscreen , toggleFullscreen : () => calls.push( 'full screen' ) } ] ,
            [ SettingsContext , panel ] ,
        ] ;

        partOf( FullscreenSetting , SettingRow , contexts( { onClose : () => calls.push( 'closed' ) } ) ).props.onChange( true ) ;

        expect( calls ).toEqual( [ 'closed' , 'full screen' ] ) ;

        partOf( FullscreenSetting , SettingRow , contexts( {} ) ).props.onChange( true ) ;

        expect( calls ).toEqual( [ 'closed' , 'full screen' , 'full screen' ] ) ;
    } ) ;

    test( 'full screen is not there where the browser has none' , () =>
    {
        browser( false ) ;

        expect( partOf( FullscreenSetting , SettingRow , [ [ FullscreenContext , fullscreen ] ] ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'SettingRow' , () =>
{
    test( 'is a switch, named by its label' , () =>
    {
        const html = renderToStaticMarkup( <SettingRow checked helper="More rows." label="Dense rows" onChange={ nothing } /> ) ;

        const id = /<label[^>]* for="([^"]+)"/.exec( html )[ 1 ] ;

        expect( html ).toMatch( new RegExp( `<input(?=[^>]*id="${ id }")(?=[^>]*role="switch")(?=[^>]*checked="")` ) ) ;
        expect( html ).toContain( 'Dense rows' ) ;
        expect( html ).toContain( 'More rows.' ) ;
    } ) ;

    test( 'gives the new state, not the event' , () =>
    {
        const chosen = [] ;

        findElement( SettingRow( { label : 'Dense rows' , onChange : value => chosen.push( value ) } ) , ( { type } ) => type === Toggle ).props.onChange( { target : { checked : true } } ) ;

        expect( chosen ).toEqual( [ true ] ) ;
    } ) ;

    test( 'without onChange, holds the control it is given' , () =>
    {
        const html = renderToStaticMarkup( <SettingRow label="View"><em>list</em></SettingRow> ) ;

        expect( html ).toContain( '<em>list</em>' ) ;
        expect( html ).not.toContain( '<input' ) ;
    } ) ;
} ) ;
