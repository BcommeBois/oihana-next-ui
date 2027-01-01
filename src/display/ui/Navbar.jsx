/**
 * Navbar component for DaisyUI.
 *
 * @module components/Navbar
 * @see https://daisyui.com/components/navbar
 */

'use client' ;


import cn from '../../themes/helpers/cn'

import LangDropDown     from '../../components/dropDowns/LangDropDown';
import ThemeDropDown    from '../../components/dropDowns/ThemeDropDown';
import Link             from '../../components/links/Link';
import FullscreenButton from '../../components/buttons/FullscreenButton';
import SoundButton      from '../../components/buttons/SoundButton';
import ThemeButton      from '../../components/buttons/ThemeButton';

import NavigationSearchButton from './navigation/NavigationSearchButton' ;

import hiddenFrom from './hiddenFrom' ;

import useConfig from '../../contexts/config/useConfig' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import getNavbarClassNames ,
{
    NAVBAR_START ,
    NAVBAR_CENTER ,
    NAVBAR_END ,
}
from '../../themes/components/navbar' ;

/**
 * @param {Object} props
 * @param {React.ElementType} [props.as='nav'] - Root element type.
 * @param {import('../../themes/colors/backgroundColor').BackgroundColor} [props.backgroundColor] - Background color.
 * @param {React.ReactNode} [props.center] - Center section content.
 * @param {React.ReactNode} [props.children] - Children (replaces default layout).
 * @param {string} [props.className] - Additional class names.
 * @param {string} [props.configPath='navbar'] - Config context path.
 * @param {Object} [props.controls] - Visibility of the end-section controls, keyed `fullscreen`, `lang`, `search`, `sound` and `theme`. Each value is `true` (shown), `false` (not rendered), or a class name applied to a wrapper — `'hidden lg:inline-flex'` keeps a control off a hand-held screen without this component knowing the application's breakpoint. `fullscreen`, `lang` and `theme` are shown by default ; `sound` — the master switch of every signal, a `SoundButton` — is opt-in, and draws nothing without a `FeedbackProvider` ; `search` is shown when there is an `onSearch`. Ignored when `children` replaces the layout.
 * @param {'md'|'lg'|'xl'} [props.hideTitleFrom] - Width from which the title, link included, leaves the bar : the logo of a side menu that stays on screen says it already. Shown everywhere by default.
 * @param {React.ReactNode} [props.left] - Extra content in the start section.
 * @param {Function} [props.onSearch] - Opens the search of the menu : a magnifying glass comes first among the controls. `Dashboard` gives it from `search.palette`.
 * @param {import('../layout/position').PositionValue} [props.position] - CSS position.
 * @param {React.Ref} [props.ref] - Forwarded ref.
 * @param {React.ReactNode} [props.right] - Extra content in the end section.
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
     hideTitleFrom : hideTitleFromProp ,
     left ,
     onSearch ,
     position : positionProp ,
     ref ,
     right ,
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

    Component = Component ?? 'nav' ;

    /**
     * Renders one end-section control according to its `controls` entry :
     * absent or `true` renders it, `false` drops it, and a string wraps it so
     * the caller can hide it at a width of its own choosing. An absent entry
     * falls back on `shown`.
     *
     * @param {string} key - `fullscreen`, `lang`, `search`, `sound` or `theme`.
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
            : control ;
    } ;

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
                    className = { cn( 'text-md font-heading min-w-0 truncate' , hiddenFrom[ hideTitleFrom ] ) }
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

                { onSearch && renderControl( 'search' , <NavigationSearchButton onClick={ onSearch } tooltipAlign="end" tooltipPosition="bottom" /> ) }

                { renderControl( 'fullscreen' , <FullscreenButton tooltipAlign="end" tooltipPosition="bottom" /> ) }

                { renderControl( 'lang' , <LangDropDown tooltipAlign="end" tooltipPosition="bottom" /> ) }

                { renderControl( 'sound' , <SoundButton tooltipAlign="end" tooltipPosition="bottom" /> , false ) }

                { renderControl( 'theme' , themeMenu
                    ? <ThemeDropDown tooltipAlign="end" tooltipPosition="bottom" />
                    : <ThemeButton   tooltipAlign="end" tooltipPosition="bottom" /> ) }

                { right }

            </div>

        </Component>
    ) ;
} ;

export default Navbar ;