/**
 * One player at a time : the tag that starts pauses the one that was playing,
 * which keeps its position.
 *
 * @module helpers/players/createPlayback
 *
 * @returns {{ claim : function(HTMLMediaElement): void , release : function(HTMLMediaElement): void }} `claim` when a tag starts, `release` when it stops or goes away.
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
