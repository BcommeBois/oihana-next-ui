'use client' ;

/**
 * SettingsMenu — on a phone, what the bar has no room for : one button, and a sheet at the
 * bottom of the screen with the settings.
 *
 * Like {@link module:app/Application}, it belongs to the showcase and is not in the npm package.
 *
 * @module app/SettingsMenu
 *
 * @param {Object} props
 * @param {string} [props.className] - Of the button : `'sm:hidden'` for a bar that shows the settings itself from there.
 * @param {( open : boolean ) => void} props.onOpenChange - Asked to open or close the sheet.
 * @param {boolean} props.open
 * @param {string} [props.path='components.buttons.settings'] - i18n path of the name, its `title`.
 */

import { useState } from 'react' ;

import { MdTune } from 'react-icons/md' ;

import Button        from '../components/Button' ;
import BottomSheet   from '../components/modals/BottomSheet' ;
import SettingsPanel from '../components/settings/SettingsPanel' ;

import useI18n from '../contexts/locale/useI18n' ;

const SettingsMenu = ( { className , onOpenChange , open , path = 'components.buttons.settings' } ) =>
{
    const { title } = useI18n( path ) ?? {} ;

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
                aria-label    = { title }
                className     = { className }
                icon          = { MdTune }
                onClick       = { handleClick }
                shape         = "square"
                style         = "ghost"
            />
            { open && (
                <BottomSheet animate={ pressed } ariaLabel={ title } onClose={ dismiss }>
                    <SettingsPanel onClose={ dismiss } title={ title } />
                </BottomSheet>
            ) }
        </>
    ) ;
} ;

SettingsMenu.displayName = 'SettingsMenu' ;

export default SettingsMenu ;
