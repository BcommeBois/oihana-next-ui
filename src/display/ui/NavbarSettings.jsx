'use client' ;

/**
 * NavbarSettings — the settings of the {@link module:components/Navbar} on a small screen : one
 * button, and a sheet at the bottom of the screen. `Navbar` draws it from its `settings`.
 *
 * It gives its name and its way out to the `SettingsPanel` it holds.
 *
 * @module display/ui/NavbarSettings
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - What the sheet holds.
 * @param {string} [props.className] - Of the button.
 * @param {( open : boolean ) => void} props.onOpenChange - Asked to open or close the sheet.
 * @param {boolean} props.open
 * @param {string} [props.path='components.buttons.settings'] - i18n path of the name, its `title`.
 *
 * @returns {React.ReactElement}
 */

import { useState } from 'react' ;

import { MdSettings } from 'react-icons/md' ;

import Button          from '../../components/Button' ;
import BottomSheet     from '../../components/modals/BottomSheet' ;
import SettingsContext from '../../components/settings/context' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

const NavbarSettings = ( { children , className , onOpenChange , open , path = 'components.buttons.settings' } ) =>
{
    const { title = 'Settings' } = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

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
                icon          = { MdSettings }
                onClick       = { handleClick }
                shape         = "square"
                style         = "ghost"
            />
            { open && (
                <BottomSheet animate={ pressed } ariaLabel={ title } onClose={ dismiss }>
                    <SettingsContext value={ { onClose : dismiss , title } }>
                        { children }
                    </SettingsContext>
                </BottomSheet>
            ) }
        </>
    ) ;
} ;

NavbarSettings.displayName = 'NavbarSettings' ;

export default NavbarSettings ;
