import resumeTime    from './resumeTime' ;
import writePosition from './writePosition' ;

/**
 * How far a player goes between two writings, in seconds.
 * @type {number}
 */
const EVERY = 5 ;

/**
 * Keeps the position of a player as it goes : every five seconds, at each
 * pause, at each jump made while paused, and when it is closed.
 *
 * Nothing is written before the file has played : opening a player neither
 * keeps nor forgets anything. A file belongs to the key it started with, even
 * if the player has been given another one since.
 *
 * @module helpers/players/createPositionKeeper
 *
 * @param {Object} [options]
 * @param {function(string, ?number): void} [options.write] - {@link module:helpers/players/writePosition} by default.
 * @returns {{ close : function(): void , flush : function(): void , follow : function(Object, ?string): void }} `follow( media , key )` at each change of state, `flush` when the page goes away, `close` when the player does.
 *
 * @example
 * ```js
 * const keeper = createPositionKeeper() ;
 *
 * store.subscribe( () => keeper.follow( store.getState() , 'harbour' ) ) ;
 * ```
 */
const createPositionKeeper = ( { write = writePosition } = {} ) =>
{
    let session = null ;

    const flush = () =>
    {
        if ( session && session.time !== session.saved )
        {
            session.saved = session.time ;
            write( session.key , resumeTime( session.time , session.duration ) ) ;
        }
    } ;

    const close = () =>
    {
        flush() ;
        session = null ;
    } ;

    const follow = ( { currentTime , duration , paused , ready } , key ) =>
    {
        // Another file, or the same one loaded again.
        if ( !ready )
        {
            close() ;
            return ;
        }

        if ( !session && !paused && key )
        {
            session = { duration , key , saved : currentTime , time : currentTime } ;
        }

        if ( !session )
        {
            return ;
        }

        session.duration = duration ;
        session.time     = currentTime ;

        if ( paused || Math.abs( currentTime - session.saved ) >= EVERY )
        {
            flush() ;
        }
    } ;

    return { close , flush , follow } ;
} ;

export default createPositionKeeper ;
