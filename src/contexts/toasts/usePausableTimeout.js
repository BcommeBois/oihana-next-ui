import { useEffect , useRef } from 'react' ;

/**
 * The least time left once the pause is over, in milliseconds : what was held is
 * not taken away under the pointer that leaves.
 * @type {number}
 */
const LEAST = 1000 ;

/**
 * Calls `run` once `delay` has passed, the time spent `paused` left out.
 *
 * @module contexts/toasts/usePausableTimeout
 *
 * @param {Function} run
 * @param {number}   [delay=0] - In milliseconds. `0` never calls.
 * @param {boolean}  [paused=false]
 */
const usePausableTimeout = ( run , delay = 0 , paused = false ) =>
{
    const latest = useRef( run ) ;
    const left   = useRef( delay ) ;

    useEffect( () =>
    {
        latest.current = run ;
    } ) ;

    useEffect( () =>
    {
        if ( paused || !( delay > 0 ) )
        {
            return undefined ;
        }

        const from  = Date.now() ;
        const timer = setTimeout( () => latest.current() , left.current ) ;

        return () =>
        {
            clearTimeout( timer ) ;
            left.current = Math.max( LEAST , left.current - ( Date.now() - from ) ) ;
        } ;
    }
    , [ delay , paused ] ) ;
} ;

export default usePausableTimeout ;
