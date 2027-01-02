'use client' ;

/**
 * SettingsPanel — the settings of the reader, one under the other : the sound, full screen,
 * the theme, the contrast, the size of the texts, their spaces, their font, less motion,
 * the language.
 *
 * It draws its content alone : put it in a {@link module:components/modals/BottomSheet}, a
 * `Modal`, or a page of its own. The `settings` of a {@link module:components/Navbar} put it in a
 * sheet on a small screen, and give it `onClose` and `title`.
 *
 * With children, it holds those and nothing else : the settings of the library in the order
 * you want, and yours, in {@link module:components/settings/SettingRow}.
 *
 * A setting that cannot be changed is not drawn : the language when there is one, the contrast,
 * the texts and less motion without `display` on `ApplicationProviders`, the font without one in `display`, the sound without a `FeedbackProvider`,
 * full screen where the browser has none.
 *
 * @module components/settings/SettingsPanel
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - The settings, in place of the ones of the library.
 * @param {string} [props.className]
 * @param {() => void} [props.onClose] - Closes what holds the panel, at once. Called before full screen, which would cover it. Leave it out in a page, and in the `settings` of a `Navbar`.
 * @param {React.ReactNode} [props.title] - A title above. None by default, « Settings » in the `settings` of a `Navbar` : `title={ false }` takes it away.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <BottomSheet ariaLabel="Settings" onClose={ hide }>
 *     <SettingsPanel onClose={ hide } title="Settings" />
 * </BottomSheet>
 * ```
 *
 * @example
 * ```jsx
 * // Its own choice, and a setting of the application
 * <SettingsPanel>
 *     <ThemeSetting />
 *     <TextSizeSetting />
 *     <SettingRow checked={ dense } icon={ MdViewAgenda } label="Dense rows" onChange={ setDense } />
 * </SettingsPanel>
 * ```
 */

import { use } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import SettingsContext   from './context' ;
import ContrastSetting   from './ContrastSetting' ;
import FullscreenSetting from './FullscreenSetting' ;
import FontSetting       from './FontSetting' ;
import LangSetting       from './LangSetting' ;
import MotionSetting     from './MotionSetting' ;
import SoundSetting      from './SoundSetting' ;
import SpacingSetting    from './SpacingSetting' ;
import TextSizeSetting   from './TextSizeSetting' ;
import ThemeSetting      from './ThemeSetting' ;

/**
 * A line between two settings, none between two switches. Drawn by the panel : a setting that
 * is not there leaves no line behind.
 */
const LINES = '[&>*+*]:mt-2 [&>*+*]:border-t [&>*+*]:border-base-300 [&>*+*]:pt-2 [&>[data-switch]+[data-switch]]:mt-0 [&>[data-switch]+[data-switch]]:border-t-0 [&>[data-switch]+[data-switch]]:pt-0' ;

const SettingsPanel = ( { children , className , onClose , title } ) =>
{
    const sheet = use( SettingsContext ) ;

    const heading = title ?? sheet.title ;

    return (
        <SettingsContext value={ { onClose : onClose ?? sheet.onClose } }>
            <div className={ cn( 'flex min-w-0 flex-col' , className ) }>

                { heading && <h2 className="px-3 pb-2 font-heading text-lg font-semibold">{ heading }</h2> }

                <div className={ cn( 'flex min-w-0 flex-col' , LINES ) }>
                    { children ?? (
                        <>
                            <SoundSetting />
                            <FullscreenSetting />
                            <ThemeSetting />
                            <ContrastSetting />
                            <TextSizeSetting />
                            <SpacingSetting />
                            <FontSetting />
                            <MotionSetting />
                            <LangSetting />
                        </>
                    ) }
                </div>

            </div>
        </SettingsContext>
    ) ;
} ;

SettingsPanel.displayName = 'SettingsPanel' ;

export default SettingsPanel ;
