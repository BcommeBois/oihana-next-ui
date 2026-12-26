'use client' ;

import useFullscreen from '../../contexts/fullscreen/useFullscreen' ;
import useI18n       from '../../contexts/locale/useI18n' ;
import NO_LOCALE     from '../../contexts/locale/noLocale' ;

import Toggle from './Toggle' ;

/**
 * EscapeLockToggle — a switch for the reader's settings : in full screen, Escape
 * goes to the page, which closes its dialog, instead of leaving full screen.
 *
 * It needs a `FullscreenProvider`, which keeps the choice on the device
 * (`ApplicationProviders` mounts one). Where the browser cannot hand the key over —
 * Safari, Firefox — it renders nothing.
 *
 * @module components/checkboxes/EscapeLockToggle
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.helper] - The line under it : how to leave full screen. Defaults to the i18n `helper` key read at `path`.
 * @param {React.ReactNode} [props.label] - Defaults to the i18n `label` key read at `path`.
 * @param {string} [props.path='components.escapeLock'] - i18n path the texts are read from ; in English otherwise.
 * @param {Object} [props.rest] - Every other prop goes to {@link module:components/checkboxes/Toggle}.
 *
 * @throws {Error} If used outside FullscreenProvider.
 *
 * @example
 * ```jsx
 * <EscapeLockToggle color="primary" />
 * ```
 */
const EscapeLockToggle = ( { helper , label , path = 'components.escapeLock' , ...rest } ) =>
{
    const { canLockEscape , lockEscape , setLockEscape } = useFullscreen() ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    if ( !canLockEscape )
    {
        return null ;
    }

    return (
        <Toggle
            helper   = { helper ?? labels.helper ?? 'To leave full screen : its button, or Escape held for two seconds.' }
            label    = { label ?? labels.label ?? 'In full screen, Escape closes the open window' }
            { ...rest }
            checked  = { lockEscape }
            onChange = { event => setLockEscape( event.target.checked ) }
        />
    ) ;
} ;

EscapeLockToggle.displayName = 'EscapeLockToggle' ;

export default EscapeLockToggle ;
