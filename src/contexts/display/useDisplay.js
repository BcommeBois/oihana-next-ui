'use client' ;

import { use } from 'react' ;

import DisplayContext from './context' ;

/**
 * The display settings of the reader. Without a `DisplayProvider` above, the texts
 * have the size of the browser and `setText` does nothing.
 *
 * @module contexts/display/useDisplay
 *
 * @returns {import('./context').DisplayContextValue}
 *
 * @example
 * ```jsx
 * const { levels , setText , text } = useDisplay() ;
 *
 * levels.map( level => (
 *     <button aria-pressed={ level === text } key={ level } onClick={ () => setText( level ) } type="button">{ level } %</button>
 * ) ) ;
 *
 * // What is in pixels does not follow by itself
 * const { scale } = useDisplay() ;
 * <Chart height={ 240 * scale } />
 * ```
 */
const useDisplay = () => use( DisplayContext ) ;

export default useDisplay ;
