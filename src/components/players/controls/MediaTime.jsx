'use client' ;

import cn from '../../../themes/helpers/cn' ;

import formatMediaTime from '../../../helpers/players/formatMediaTime' ;

/**
 * The position and the duration : `0:12 / 0:33`. Not read aloud : the time
 * slider says both, in words. In a narrow player (`@container`), the position alone.
 *
 * @module components/players/controls/MediaTime
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaTime media={ media } />
 * ```
 */
const MediaTime = ( { className , media } ) => (
    <span aria-hidden="true" className={ cn( 'px-1 text-xs whitespace-nowrap tabular-nums' , className ) }>
        { formatMediaTime( media.currentTime , media.duration ) }
        <span className="@max-[22rem]:hidden"> / { formatMediaTime( media.duration ) }</span>
    </span>
) ;

export default MediaTime ;
