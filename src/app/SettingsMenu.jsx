'use client' ;

/**
 * SettingsMenu — on a phone, what the bar has no room for : one button, and a sheet at the
 * bottom of the screen with full screen, the language, the sound, the theme and the size of
 * the texts.
 *
 * Like {@link module:app/Application}, it belongs to the showcase and is not in the npm package.
 *
 * @module app/SettingsMenu
 *
 * @param {Object} props
 * @param {string} [props.className] - Of the button : `'sm:hidden'` for a bar that shows the settings itself from there.
 * @param {( open : boolean ) => void} props.onOpenChange - Asked to open or close the sheet.
 * @param {boolean} props.open
 * @param {string} [props.path='app.settings'] - i18n path of the labels.
 */

import { useState } from 'react' ;

import { MdBrightnessAuto , MdCheck , MdDarkMode , MdFullscreen , MdFullscreenExit , MdLightMode , MdTune , MdVolumeOff , MdVolumeUp } from 'react-icons/md' ;

import Button from '../components/Button' ;
import Flag   from '../components/icons/Flag' ;

import ChoiceTiles      from '../components/choices/ChoiceTiles' ;
import SegmentedControl from '../components/SegmentedControl' ;

import BottomSheet from '../components/modals/BottomSheet' ;

import { DARK , LIGHT , SYSTEM } from '../contexts/themes/provider' ;

import useDisplay    from '../contexts/display/useDisplay' ;
import useFeedback   from '../contexts/feedback/useFeedback' ;
import useFullscreen from '../contexts/fullscreen/useFullscreen' ;
import useI18n       from '../contexts/locale/useI18n' ;
import useLang       from '../contexts/lang/useLang' ;
import useThemes     from '../contexts/themes/useThemes' ;

import useNumberFormat from '../hooks/useNumberFormat' ;

import cn from '../themes/helpers/cn' ;

const ROW_CLASS = 'flex w-full cursor-pointer items-center gap-3 rounded-box px-3 py-3 text-start transition-colors hover:bg-base-200 focus-visible:outline-2 focus-visible:outline-base-content' ;

const ICON_CLASS = 'size-6 shrink-0 text-base-content/70' ;

const THEMES =
[
    { icon : MdBrightnessAuto , value : SYSTEM } ,
    { icon : MdLightMode      , value : LIGHT } ,
    { icon : MdDarkMode       , value : DARK } ,
] ;

/**
 * Side by side, the icon goes above the name and the tick in the corner : on one line, a third of
 * the sheet has no room for the name. The width is in `rem` : with bigger texts, they go back to rows.
 */
const THEME_GRID = 'grid-cols-1 @2xs:grid-cols-3' ;
const THEME_TILE = '@2xs:flex-col @2xs:justify-center @2xs:gap-1 @2xs:text-center @2xs:[&>svg]:absolute @2xs:[&>svg]:end-1.5 @2xs:[&>svg]:top-1.5' ;

const languageName = code => new Intl.DisplayNames( [ code ] , { type : 'language' } ).of( code ) ?? code ;

/**
 * A setting : what it is, and where it stands.
 */
const Row = ( { icon : Icon , label , onClick , state } ) => (
    <button className={ ROW_CLASS } onClick={ onClick } type="button">
        <Icon aria-hidden="true" className={ ICON_CLASS } />
        <span className="grow">{ label }</span>
        <span className="text-sm text-base-content/70">{ state }</span>
    </button>
) ;

/**
 * One of several answers, the chosen one with a check.
 */
const Choice = ( { checked , children , className , icon , ...rest } ) => (
    <button aria-pressed={ checked } className={ ROW_CLASS } type="button" { ...rest }>
        { icon }
        <span className={ cn( 'grow' , className , checked && 'font-semibold' ) }>{ children }</span>
        { checked && <MdCheck aria-hidden="true" className={ ICON_CLASS } /> }
    </button>
) ;

const Settings = ( { dismiss , labels } ) =>
{
    const feedback = useFeedback() ;

    const { formatNumber }                    = useNumberFormat() ;
    const { levels , setText , text }         = useDisplay() ;
    const { setTheme , theme }                = useThemes() ;
    const { isFullscreen , toggleFullscreen } = useFullscreen() ;
    const { lang , languages , setLang }      = useLang() ;

    // The page in full screen would cover the sheet : it goes away first. At once : a wider page would take the sheet away before the end of its fall.
    const onFullscreen = () =>
    {
        dismiss() ;
        toggleFullscreen() ;
    } ;

    return (
        <>
            <h2 className="px-3 pb-2 font-heading text-lg font-semibold">{ labels.title }</h2>

            { feedback && <Row icon={ feedback.sound ? MdVolumeUp : MdVolumeOff } label={ labels.sound } onClick={ feedback.toggleSound } state={ feedback.sound ? labels.on : labels.off } /> }

            <Row icon={ isFullscreen ? MdFullscreenExit : MdFullscreen } label={ labels.fullscreen } onClick={ onFullscreen } state={ isFullscreen ? labels.on : labels.off } />

            <div className="mt-2 border-t border-base-300 px-3 pt-3 pb-1">
                <ChoiceTiles
                    aria-label    = { labels.theme }
                    className     = "@container"
                    gridClassName = { THEME_GRID }
                    onChange      = { setTheme }
                    options       = { THEMES.map( ( { icon : Icon , value } ) => ( { className : THEME_TILE , label : labels[ value ] , mark : <Icon className={ ICON_CLASS } /> , value } ) ) }
                    value         = { theme }
                />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-base-300 px-3 py-3">
                <span className="grow">{ labels.textSize }</span>
                <SegmentedControl
                    ariaLabel = { labels.textSize }
                    items     = { levels.map( level => ( { key : level , label : formatNumber( level / 100 , { style : 'percent' } ) } ) ) }
                    onChange  = { setText }
                    value     = { text }
                />
            </div>

            { languages?.length > 1 && (
                <fieldset className="mt-2 border-t border-base-300 pt-2">
                    <legend className="sr-only">{ labels.language }</legend>
                    { languages.map( code => (
                        <Choice
                            checked   = { code === lang }
                            className = "capitalize"
                            icon      = { <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center"><Flag lang={ code } /></span> }
                            key       = { code }
                            lang      = { code }
                            onClick   = { () => setLang( code ) }
                        >
                            { languageName( code ) }
                        </Choice>
                    ) ) }
                </fieldset>
            ) }
        </>
    ) ;
} ;

const SettingsMenu = ( { className , onOpenChange , open , path = 'app.settings' } ) =>
{
    const labels = useI18n( path ) ?? {} ;

    // Only a sheet asked for slides in : the one that takes over from the bar, as the window narrows, is there at once.
    const [ pressed , setPressed ] = useState( false ) ;

    if ( pressed && !open )
    {
        setPressed( false ) ;
    }

    const dismiss = () => onOpenChange( false ) ;

    const handleClick = () =>
    {
        setPressed( true ) ;
        onOpenChange( true ) ;
    } ;

    return (
        <>
            <Button
                aria-haspopup = "dialog"
                aria-label    = { labels.title }
                className     = { className }
                icon          = { MdTune }
                onClick       = { handleClick }
                shape         = "square"
                style         = "ghost"
            />
            { open && (
                <BottomSheet animate={ pressed } ariaLabel={ labels.title } onClose={ dismiss }>
                    <Settings dismiss={ dismiss } labels={ labels } />
                </BottomSheet>
            ) }
        </>
    ) ;
} ;

SettingsMenu.displayName = 'SettingsMenu' ;

export default SettingsMenu ;
