'use client' ;

import { MdPictureInPictureAlt } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import MediaButton from './MediaButton' ;

/**
 * Sends the video in a small window that stays above the others, and brings it
 * back. Nothing is drawn where the browser has no such window.
 *
 * @module components/players/controls/MediaPipButton
 *
 * @param {Object} props
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {string} [props.path='components.player']
 * @param {Object} [props.rest] - Any other prop of {@link module:components/players/controls/MediaButton}.
 * @returns {?React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaPipButton media={ media } />
 * ```
 */
const MediaPipButton = ( { media , path = 'components.player' , ...rest } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    if ( !media.canPictureInPicture )
    {
        return null ;
    }

    return (
        <MediaButton
            icon    = { MdPictureInPictureAlt }
            label   = { media.pictureInPicture ? ( labels.exitPictureInPicture ?? 'Leave picture in picture' ) : ( labels.pictureInPicture ?? 'Picture in picture' ) }
            onClick = { media.togglePictureInPicture }
            { ...rest }
        />
    ) ;
} ;

export default MediaPipButton ;
