/**
 * A player whose length is known before its file is loaded : with
 * `preload="none"`, the length shows and the time bar works at once.
 *
 * The length of the file wins as soon as there is one. Until then, a jump stays
 * within the length given : the position waits, and is applied once the file is there.
 *
 * @module helpers/players/withKnownDuration
 *
 * @param {Object} media - What {@link module:hooks/useMediaElement} returns.
 * @param {number} [duration] - In seconds. Missing, zero or not a number, it changes nothing.
 * @returns {Object} The same object when there is nothing to add.
 *
 * @example
 * ```js
 * const media = withKnownDuration( useMediaElement( video ) , 33 ) ;
 * ```
 */
const withKnownDuration = ( media , duration ) =>
{
    if ( media.duration !== null || !Number.isFinite( duration ) || duration <= 0 )
    {
        return media ;
    }

    // Loaded, and the file does not say its length : the tag keeps its own position within it.
    if ( media.ready )
    {
        return { ...media , duration } ;
    }

    const seek = seconds => media.seek( Math.min( seconds , duration ) ) ;

    return {
        ...media ,
        duration ,
        seek ,
        skip : delta => seek( media.currentTime + delta ) ,
    } ;
} ;

export default withKnownDuration ;
