'use client' ;

import { useEffect , useState } from 'react' ;

import createPositionKeeper from '../../../helpers/players/createPositionKeeper' ;
import readPosition         from '../../../helpers/players/readPosition' ;

const PAGE_HIDE = 'pagehide' ;

const createKeeper = () => createPositionKeeper() ;

/**
 * Comes back to where a file was left on this device, and keeps where it is.
 * The player is put there, and does not start by itself.
 *
 * @module components/players/hooks/useKeptPosition
 *
 * @param {Object} media - What {@link module:hooks/useMediaElement} returns.
 * @param {Object} options
 * @param {string} options.address - The file : another one has its own position.
 * @param {?string} [options.resumeKey] - The name of the file ; nothing is kept without one.
 * @param {number} [options.startTime] - Given, the file starts there. Its position is kept all the same.
 *
 * @example
 * ```jsx
 * useKeptPosition( media , { address : src , resumeKey : 'harbour' } ) ;
 * ```
 */
const useKeptPosition = ( { currentTime , duration , paused , ready , seek } , { address , resumeKey , startTime } ) =>
{
    const [ keeper ] = useState( createKeeper ) ;

    const placed = startTime !== undefined ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: `address` is listed for the re-run alone.
    useEffect( () =>
    {
        const time = resumeKey && !placed ? readPosition( resumeKey ) : null ;

        if ( time !== null )
        {
            seek( time ) ;
        }
    }
    , [ address , placed , resumeKey , seek ] ) ;

    useEffect( () =>
    {
        keeper.follow( { currentTime , duration , paused , ready } , resumeKey ) ;
    }
    , [ currentTime , duration , keeper , paused , ready , resumeKey ] ) ;

    useEffect( () =>
    {
        window.addEventListener( PAGE_HIDE , keeper.flush ) ;

        return () =>
        {
            window.removeEventListener( PAGE_HIDE , keeper.flush ) ;
            keeper.close() ;
        } ;
    }
    , [ keeper ] ) ;
} ;

export default useKeptPosition ;
