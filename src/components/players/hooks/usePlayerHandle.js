'use client' ;

import { useImperativeHandle } from 'react' ;

/**
 * What a player gives its host : the actions of `useMediaElement`, and
 * `element`, the tag.
 *
 * @module components/players/hooks/usePlayerHandle
 *
 * @param {React.Ref} ref - The one of the host.
 * @param {Object} media - What {@link module:hooks/useMediaElement} returns.
 * @param {React.RefObject<HTMLMediaElement>} tag
 *
 * @example
 * ```jsx
 * usePlayerHandle( ref , media , audio ) ;
 * ```
 */
const usePlayerHandle = ( ref , media , tag ) =>
{
    useImperativeHandle( ref , () => (
    {
        get element()
        {
            return tag.current ;
        } ,
        pause                  : media.pause ,
        play                   : media.play ,
        retry                  : media.retry ,
        seek                   : media.seek ,
        setCaption             : media.setCaption ,
        setMuted               : media.setMuted ,
        setRate                : media.setRate ,
        setVolume              : media.setVolume ,
        skip                   : media.skip ,
        toggle                 : media.toggle ,
        toggleCaptions         : media.toggleCaptions ,
        toggleFullscreen       : media.toggleFullscreen ,
        toggleMuted            : media.toggleMuted ,
        togglePictureInPicture : media.togglePictureInPicture ,
    } )
    , [ media , tag ] ) ;
} ;

export default usePlayerHandle ;
