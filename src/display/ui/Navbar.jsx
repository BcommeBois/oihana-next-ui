/**
 * Navbar component for DaisyUI.
 *
 * @module components/Navbar
 * @see https://daisyui.com/components/navbar
 */

'use client' ;

import { Fragment , useState } from 'react' ;

import { MdSettings } from 'react-icons/md' ;

import { useMedia } from 'react-use' ;

import cn from '../../themes/helpers/cn'

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

import LangDropDown     from '../../components/dropDowns/LangDropDown';
import TextSizeDropDown from '../../components/dropDowns/TextSizeDropDown';
import ThemeDropDown    from '../../components/dropDowns/ThemeDropDown';
import Link             from '../../components/links/Link';
import ActionsReveal    from '../../components/buttons/ActionsReveal';
import FullscreenButton from '../../components/buttons/FullscreenButton';
import SoundButton      from '../../components/buttons/SoundButton';
import ThemeButton      from '../../components/buttons/ThemeButton';

import NavigationSearchButton from './navigation/NavigationSearchButton' ;

import hiddenFrom     from './hiddenFrom' ;
import NavbarSettings from './NavbarSettings' ;

import useConfig from '../../contexts/config/useConfig' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import getNavbarClassNames ,
{
    NAVBAR_START ,
    NAVBAR_CENTER ,
    NAVBAR_END ,
}
from '../../themes/components/navbar' ;

/** The controls drawn only when `controls` asks for them. */
const OPT_IN = [ 'sound' , 'text' ] ;

/**
 * From `sm` up, with `settings`. The query is in `rem`, as Tailwind writes the class : with bigger
 * texts in the browser, `640px` would open the settings in the view that is hidden.
 */
const SMALL =
{
    sm    : { button : 'sm:hidden'  , others : 'hidden sm:contents'  , query : '(min-width: 40rem)' } ,
    md    : { button : 'md:hidden'  , others : 'hidden md:contents'  , query : '(min-width: 48rem)' } ,
    lg    : { button : 'lg:hidden'  , others : 'hidden lg:contents'  , query : '(min-width: 64rem)' } ,
    xl    : { button : 'xl:hidden'  , others : 'hidden xl:contents'  , query : '(min-width: 80rem)' } ,
    '2xl' : { button : '2xl:hidden' , others : 'hidden 2xl:contents' , query : '(min-width: 96rem)' } ,
} ;

/** The bubbles of the controls open under the bar, and stay in the window. */
const TIP = { tooltipAlign : 'end' , tooltipPosition : 'bottom' } ;

/**
 * @param {Object} props
 * @param {React.ElementType} [props.as='nav'] - Root element type.
 * @param {import('../../themes/colors/backgroundColor').BackgroundColor} [props.backgroundColor] - Background color.
 * @param {React.ReactNode} [props.center] - Center section content.
 * @param {React.ReactNode} [props.children] - Children (replaces default layout).
 * @param {string} [props.className] - Additional class names.
 * @param {string} [props.configPath='navbar'] - Config context path.
 * @param {Object} [props.controls] - Visibility of the end-section controls, keyed `fullscreen`, `lang`, `search`, `settings`, `sound`, `text` and `theme`. Each value is `true` (shown), `false` (not rendered), or a class name applied to a wrapper — `'hidden lg:inline-flex'` keeps a control off a hand-held screen without this component knowing the application's breakpoint. `fullscreen`, `lang` and `theme` are shown by default ; `sound` — the master switch of every signal, a `SoundButton` — is opt-in, and draws nothing without a `FeedbackProvider` ; `text`, the size of the texts (`TextSizeDropDown`), is opt-in too, and draws nothing without `display` on `ApplicationProviders` ; `settings` is the button of `folded`, and hides with it all that it unfolds ; `search` is shown when there is an `onSearch`. Ignored when `children` replaces the layout.
 * @param {string[]} [props.folded=[]] - The controls kept behind a settings button at the end of the bar, which unfolds them on its side (`ActionsReveal`) : `[ 'sound' , 'theme' ]`. They still answer to `controls`. None by default, and no button.
 * @param {boolean} [props.foldedOpen] - Whether the folded controls are out, decided by the application : to keep them in step with a sheet that shows the same settings on a small screen. The bar decides by itself without it. With `settings`, it is the state of their sheet too.
 * @param {'md'|'lg'|'xl'|'2xl'} [props.hideTitleFrom] - Width from which the title, link included, leaves the bar : the logo of a side menu that stays on screen says it already. Shown everywhere by default.
 * @param {React.ReactNode} [props.left] - Extra content in the start section.
 * @param {( open : boolean ) => void} [props.onFoldedOpenChange] - Called when the folded controls come out or go back. With `foldedOpen`, asked to.
 * @param {Function} [props.onSearch] - Opens the search of the menu : a magnifying glass comes first among the controls. `Dashboard` gives it from `search.palette`.
 * @param {import('../layout/position').PositionValue} [props.position] - CSS position.
 * @param {React.Ref} [props.ref] - Forwarded ref.
 * @param {React.ReactNode} [props.right] - Extra content in the end section.
 * @param {React.ReactNode} [props.settings] - The settings of a small screen, a `SettingsPanel` most often. Under `sm`, the bar keeps the search, `right` and one button, which opens them in a sheet : the other controls leave it, so put in the panel what a phone needs. From `sm` up, nothing changes. When the width changes, the settings that are open go from `folded` to the sheet, and back. None by default.
 * @param {import('../../themes/filters/shadow').ShadowValue} [props.shadow] - Box shadow.
 * @param {boolean} [props.themeMenu=false] - The theme is chosen in a list, the one of the device included (`ThemeDropDown`), in place of the button that goes from light to dark.
 * @param {string} [props.titleClassName] - The additional title class names.
 */
const Navbar =
({
     as : Component ,
     backgroundColor : backgroundColorProp,
     center ,
     children ,
     className : classNameProp ,
     configPath = 'ui.navbar' ,
     controls ,
     folded = [] ,
     foldedOpen ,
     hideTitleFrom : hideTitleFromProp ,
     left ,
     onFoldedOpenChange ,
     onSearch ,
     position : positionProp ,
     ref ,
     right ,
     settings ,
     shadow  : shadowProp ,
     themeMenu = false ,
     titleClassName : titleClassNameProp ,
     ...rest
 }) =>
{
    const {
        backgroundColor = backgroundColorProp ,
        className       = classNameProp ,
        hideTitleFrom   = hideTitleFromProp ,
        position        = positionProp ,
        shadow          = shadowProp ,
        titleClassName  = titleClassNameProp ,
    }
    = useConfig( configPath ) ?? {} ;

    const titleStep = useScaledBreakpoint( hideTitleFrom ) ;

    Component = Component ?? 'nav' ;

    /**
     * Renders one end-section control according to its `controls` entry :
     * absent or `true` renders it, `false` drops it, and a string wraps it so
     * the caller can hide it at a width of its own choosing. An absent entry
     * falls back on `shown`.
     *
     * @param {string} key - One of the keys of `controls`.
     * @param {React.ReactElement} control
     * @param {boolean} [shown=true] - Whether an absent entry renders the control.
     * @returns {?React.ReactElement}
     */
    const renderControl = ( key , control , shown = true ) =>
    {
        const setting = controls?.[ key ] ?? shown ;

        if ( setting === false ) { return null ; }

        return typeof setting === 'string'
            ? <span key={ key } className={ setting }>{ control }</span>
            : <Fragment key={ key }>{ control }</Fragment> ;
    } ;

    /** In the order of the bar. The search comes first. */
    const allControls =
    {
        search     : onSearch && <NavigationSearchButton onClick={ onSearch } { ...TIP } /> ,
        fullscreen : <FullscreenButton { ...TIP } /> ,
        lang       : <LangDropDown { ...TIP } /> ,
        sound      : <SoundButton { ...TIP } /> ,
        theme      : themeMenu ? <ThemeDropDown { ...TIP } /> : <ThemeButton { ...TIP } /> ,
        text       : <TextSizeDropDown { ...TIP } /> ,
    } ;

    const renderControls = inFold => Object.entries( allControls )
        .filter( ( [ key , control ] ) => control && folded.includes( key ) === inFold )
        .map( ( [ key , control ] ) => renderControl( key , control , !OPT_IN.includes( key ) ) )
        .filter( Boolean ) ;

    const shown    = renderControls( false ) ;
    const unfolded = renderControls( true ) ;

    const hasFold = unfolded.length > 0 && controls?.settings !== false ;

    const small = SMALL[ useScaledBreakpoint( 'sm' ) ] ;

    const wide = useMedia( small.query , false ) ;

    const [ openState , setOpenState ] = useState( false ) ;

    const open = foldedOpen ?? openState ;

    const handleOpenChange = next =>
    {
        setOpenState( next ) ;
        onFoldedOpenChange?.( next ) ;
    } ;

    // The sheet has nothing to become in the bar : it does not come back later by itself.
    if ( settings && wide && openState && !hasFold )
    {
        setOpenState( false ) ;
    }

    const isFoldOpen = settings ? wide && open : open ;

    const isSearch = ( { key } ) => key === 'search' ;

    const others =
    (
        <>
            { shown.filter( control => !isSearch( control ) ) }

            { hasFold && renderControl( 'settings' ,
                <ActionsReveal icon={ MdSettings } onOpenChange={ handleOpenChange } open={ isFoldOpen } path="components.buttons.settings" { ...TIP }>
                    { unfolded }
                </ActionsReveal>
            ) }
        </>
    ) ;

    const { title } = useI18n() ;

    const classNames = getNavbarClassNames
    ({
        backgroundColor ,
        className ,
        position ,
        shadow ,
    }) ;

    if ( children )
    {
        return (
            <Component className={ classNames } ref={ ref } { ...rest }>
                { children }
            </Component>
        ) ;
    }

    // <LinkButton href="/">

    return (
        <Component className={ classNames } ref={ ref } { ...rest }>

            {/* `min-w-0` and `truncate` together : a flex item refuses to
                shrink below its content unless it is told it may, so without
                the first the long title pushes the controls off the bar
                instead of being cut. `truncate` sits on the ANCHOR, which the
                flex container blockifies : on the inline span inside, the
                ellipsis has no box to clip against and the text runs over the
                controls.
                daisyUI gives each side half of the bar, to keep the middle one
                centred. Without a middle, the controls take what they need and
                the title has the rest : on a phone, they do not fit in a half. */}
            <div className={ cn( NAVBAR_START , 'gap-2 mx-1 min-w-0' , !center && 'w-auto flex-1' ) }>
                { left }
                <Link
                    className = { cn( 'text-md font-heading min-w-0 truncate' , hiddenFrom[ titleStep ] ) }
                    href      = "/"
                >
                    <span className={ titleClassName }>
                        { title }
                    </span>
                </Link>
            </div>

            { !!center && (
                <div className={ NAVBAR_CENTER }>
                    { center }
                </div>
            ) }

            <div className={ cn( NAVBAR_END , 'gap-1 mx-2' , !center && 'w-auto shrink-0' ) }>

                { shown.filter( isSearch ) }

                { settings ? (
                    <>
                        <div className={ small.others }>{ others }</div>
                        <NavbarSettings className={ small.button } onOpenChange={ handleOpenChange } open={ !wide && open }>
                            { settings }
                        </NavbarSettings>
                    </>
                ) : others }

                { right }

            </div>

        </Component>
    ) ;
} ;

export default Navbar ;