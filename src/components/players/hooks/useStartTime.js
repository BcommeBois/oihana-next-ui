'use client' ;

import { useEffect } from 'react' ;

/**
 * Puts a player where it starts, for each file it is given.
 *
 * @module components/players/hooks/useStartTime
 *
 * @param {Function} seek - From {@link module:hooks/useMediaElement}.
 * @param {string} address - The file : another one starts there too.
 * @param {number} [startTime] - In seconds.
 *
 * @example
 * ```jsx
 * useStartTime( media.seek , src , 12 ) ;
 * ```
 */
const useStartTime = ( seek , address , startTime ) =>
{
    // biome-ignore lint/correctness/useExhaustiveDependencies: `address` is listed for the re-run alone.
    useEffect( () =>
    {
        if ( startTime > 0 )
        {
            seek( startTime ) ;
        }
    }
    , [ address , seek , startTime ] ) ;
} ;

export default useStartTime ;
