'use client' ;

import { MdPause , MdPlayArrow , MdReplay } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import MediaButton from './MediaButton' ;

/**
 * Plays, pauses, and at the end plays again.
 *
 * @module components/players/controls/MediaPlayButton
 *
 * @param {Object} props
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {string} [props.path='components.player']
 * @param {Object} [props.rest] - Any other prop of {@link module:components/players/controls/MediaButton}.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * const media = useMediaElement( videoRef ) ;
 *
 * <MediaPlayButton media={ media } />
 * ```
 */
const MediaPlayButton = ( { media , path = 'components.player' , ...rest } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    if ( media.ended )
    {
        return <MediaButton icon={ MdReplay } label={ labels.replay ?? 'Replay' } onClick={ media.toggle } { ...rest } /> ;
    }

    return media.paused
        ? <MediaButton icon={ MdPlayArrow } label={ labels.play ?? 'Play' } onClick={ media.toggle } { ...rest } />
        : <MediaButton icon={ MdPause } label={ labels.pause ?? 'Pause' } onClick={ media.toggle } { ...rest } /> ;
} ;

export default MediaPlayButton ;
