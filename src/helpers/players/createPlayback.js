/**
 * One player at a time : the one that starts pauses the one that was playing. A
 * tag keeps its position. Anything with a `pause()` can take its turn.
 *
 * @module helpers/players/createPlayback
 *
 * @returns {{ claim : function({ pause : Function }): void , release : function({ pause : Function }): void }} `claim` when one starts, `release` when it stops or goes away.
 *
 * @example
 * ```js
 * const playback = createPlayback() ;
 *
 * playback.claim( first ) ;
 * playback.claim( second ) ; // the first one is paused
 * ```
 */
const createPlayback = () =>
{
    let playing = null ;

    return {
        claim : element =>
        {
            const former = playing ;

            playing = element ;

            if ( former && former !== element )
            {
                former.pause() ;
            }
        } ,

        release : element =>
        {
            if ( playing === element )
            {
                playing = null ;
            }
        } ,
    } ;
} ;

export default createPlayback ;
