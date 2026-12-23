'use client' ;

import { MdClosedCaption , MdOutlineClosedCaption } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import MediaMenu from './MediaMenu' ;

const OFF = 'off' ;

/**
 * The captions : none, or one of those of the video. Nothing is drawn when it
 * has none.
 *
 * @module components/players/controls/MediaCaptionsMenu
 *
 * @param {Object} props
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {Function} [props.onOpenChange] - `( open ) => void`.
 * @param {string} [props.path='components.player']
 * @returns {?React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaCaptionsMenu media={ media } />
 * ```
 */
const MediaCaptionsMenu = ( { media , onOpenChange , path = 'components.player' } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    if ( media.captions.length === 0 )
    {
        return null ;
    }

    return (
        <MediaMenu
            icon         = { media.caption === null ? MdOutlineClosedCaption : MdClosedCaption }
            label        = { labels.captions ?? 'Captions' }
            onOpenChange = { onOpenChange }
            options      =
            { [
                { active : media.caption === null , key : OFF , label : labels.captionsOff ?? 'Off' , onSelect : () => media.setCaption( null ) } ,
                ...media.captions.map( ( { label , language } , rank ) => (
                {
                    active   : media.caption === rank ,
                    key      : rank ,
                    label    : label || language ,
                    onSelect : () => media.setCaption( rank ) ,
                } ) ) ,
            ] }
        />
    ) ;
} ;

export default MediaCaptionsMenu ;
