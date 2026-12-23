'use client' ;

import { MdVolumeDown , MdVolumeOff , MdVolumeUp } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import cn from '../../../themes/helpers/cn' ;

import useNumberFormat from '../../../hooks/useNumberFormat' ;

import Range from '../../ranges/Range' ;

import MediaButton from './MediaButton' ;

/**
 * The volume from which the icon shows a loud one.
 * @type {number}
 */
const LOUD = 0.5 ;

const STEP = 0.05 ;

/**
 * The sound : a button that mutes, and a slider. The slider is not drawn where
 * a script cannot set the volume (iPhone, iPad), nor in a narrow player : its
 * container has to be a container query (`@container`).
 *
 * It takes the colour of the text around it, and its knob the background of the
 * theme. Where the text does not follow the theme, `--player-thumb` gives the
 * knob a colour that shows on it.
 *
 * @module components/players/controls/MediaVolume
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {string} [props.path='components.player']
 * @param {string} [props.sliderClassName] - Classes on the slider ; `block` keeps it whatever the width.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaVolume media={ media } />
 * ```
 */
const MediaVolume = ( { className , media , path = 'components.player' , sliderClassName } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatPercent } = useNumberFormat() ;

    const volume = media.muted ? 0 : media.volume ;

    const icon = volume >= LOUD ? MdVolumeUp : MdVolumeDown ;

    return (
        <div className={ cn( 'flex items-center gap-1' , className ) }>
            <MediaButton
                icon    = { volume === 0 ? MdVolumeOff : icon }
                label   = { volume === 0 ? ( labels.unmute ?? 'Unmute' ) : ( labels.mute ?? 'Mute' ) }
                onClick = { media.toggleMuted }
            />
            { media.canSetVolume && (
                <Range
                    aria-label     = { labels.volume ?? 'Volume' }
                    aria-valuetext = { formatPercent( volume , { maximumFractionDigits : 0 } ) }
                    className      = { cn( 'hidden w-20 @md:block' , sliderClassName ) }
                    max            = { 1 }
                    min            = { 0 }
                    onChange       = { media.setVolume }
                    rangeClassName = "block [--range-bg:color-mix(in_oklab,currentColor_25%,transparent)] [--range-thumb:var(--player-thumb,var(--color-base-100))]"
                    size           = "xs"
                    step           = { STEP }
                    value          = { volume }
                />
            ) }
        </div>
    ) ;
} ;

export default MediaVolume ;
