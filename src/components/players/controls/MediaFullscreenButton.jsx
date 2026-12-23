'use client' ;

import { MdFullscreen , MdFullscreenExit } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import MediaButton from './MediaButton' ;

/**
 * Puts the player fullscreen, and leaves. Nothing is drawn where it cannot be.
 *
 * @module components/players/controls/MediaFullscreenButton
 *
 * @param {Object} props
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {string} [props.path='components.player']
 * @param {Object} [props.rest] - Any other prop of {@link module:components/players/controls/MediaButton}.
 * @returns {?React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaFullscreenButton media={ media } />
 * ```
 */
const MediaFullscreenButton = ( { media , path = 'components.player' , ...rest } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    if ( !media.canFullscreen )
    {
        return null ;
    }

    return (
        <MediaButton
            icon         = { media.fullscreen ? MdFullscreenExit : MdFullscreen }
            label        = { media.fullscreen ? ( labels.exitFullscreen ?? 'Leave full screen' ) : ( labels.fullscreen ?? 'Full screen' ) }
            onClick      = { media.toggleFullscreen }
            tooltipAlign = "end"
            { ...rest }
        />
    ) ;
} ;

export default MediaFullscreenButton ;
