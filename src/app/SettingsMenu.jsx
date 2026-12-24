'use client' ;

/**
 * SettingsMenu — on a phone, what the bar has no room for : one button, and a sheet at the
 * bottom of the screen with full screen, the language, the sound and the theme.
 *
 * Like {@link module:app/Application}, it belongs to the showcase and is not in the npm package.
 *
 * @module app/SettingsMenu
 *
 * @param {Object} props
 * @param {string} [props.className] - Of the button : `'sm:hidden'` for a bar that shows the settings itself from there.
 * @param {string} [props.path='app.settings'] - i18n path of the labels.
 */

import { useState } from 'react' ;

import { MdCheck , MdDarkMode , MdFullscreen , MdFullscreenExit , MdLightMode , MdTune , MdVolumeOff , MdVolumeUp } from 'react-icons/md' ;

import Button from '../components/Button' ;
import Flag   from '../components/icons/Flag' ;

import BottomSheet from '../components/modals/BottomSheet' ;

import useFeedback   from '../contexts/feedback/useFeedback' ;
import useFullscreen from '../contexts/fullscreen/useFullscreen' ;
import useI18n       from '../contexts/locale/useI18n' ;
import useLang       from '../contexts/lang/useLang' ;
import useThemes     from '../contexts/themes/useThemes' ;

import cn from '../themes/helpers/cn' ;

const ROW_CLASS = 'flex w-full cursor-pointer items-center gap-3 rounded-box px-3 py-3 text-start transition-colors hover:bg-base-200 focus-visible:outline-2 focus-visible:outline-base-content' ;

const ICON_CLASS = 'size-6 shrink-0 text-base-content/70' ;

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

const Settings = ( { close , labels } ) =>
{
    const feedback = useFeedback() ;

    const { isDark , toggleIsDark }           = useThemes() ;
    const { isFullscreen , toggleFullscreen } = useFullscreen() ;
    const { lang , languages , setLang }      = useLang() ;

    // The page in full screen would cover the sheet : it goes away first.
    const onFullscreen = () =>
    {
        close() ;
        toggleFullscreen() ;
    } ;

    return (
        <>
            <h2 className="px-3 pb-2 font-heading text-lg font-semibold">{ labels.title }</h2>

            <Row icon={ isDark ? MdDarkMode : MdLightMode } label={ labels.theme } onClick={ toggleIsDark } state={ isDark ? labels.dark : labels.light } />

            { feedback && <Row icon={ feedback.sound ? MdVolumeUp : MdVolumeOff } label={ labels.sound } onClick={ feedback.toggleSound } state={ feedback.sound ? labels.on : labels.off } /> }

            <Row icon={ isFullscreen ? MdFullscreenExit : MdFullscreen } label={ labels.fullscreen } onClick={ onFullscreen } state={ isFullscreen ? labels.on : labels.off } />

            { languages?.length > 1 && (
                <fieldset className="mt-2 border-t border-base-300 pt-2">
                    <legend className="sr-only">{ labels.language }</legend>
                    { languages.map( code => (
                        <button aria-pressed={ code === lang } className={ ROW_CLASS } key={ code } lang={ code } onClick={ () => setLang( code ) } type="button">
                            <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center"><Flag lang={ code } /></span>
                            <span className={ cn( 'grow capitalize' , code === lang && 'font-semibold' ) }>{ languageName( code ) }</span>
                            { code === lang && <MdCheck aria-hidden="true" className={ ICON_CLASS } /> }
                        </button>
                    ) ) }
                </fieldset>
            ) }
        </>
    ) ;
} ;

const SettingsMenu = ( { className , path = 'app.settings' } ) =>
{
    const labels = useI18n( path ) ?? {} ;

    const [ open , setOpen ] = useState( false ) ;

    return (
        <>
            <Button
                aria-haspopup = "dialog"
                aria-label    = { labels.title }
                className     = { className }
                icon          = { MdTune }
                onClick       = { () => setOpen( true ) }
                shape         = "square"
                style         = "ghost"
            />
            { open && (
                <BottomSheet ariaLabel={ labels.title } onClose={ () => setOpen( false ) }>
                    { ( { close } ) => <Settings close={ close } labels={ labels } /> }
                </BottomSheet>
            ) }
        </>
    ) ;
} ;

SettingsMenu.displayName = 'SettingsMenu' ;

export default SettingsMenu ;
