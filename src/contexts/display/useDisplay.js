'use client' ;

import { use } from 'react' ;

import DisplayContext from './context' ;

/**
 * The display settings of the reader. Without a `DisplayProvider` above, the texts
 * have the size of the browser, the colours are the ones of the theme, and nothing changes them.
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
 *
 * // The contrast : 'system', 'normal' or 'more'
 * const { contrast , setContrast } = useDisplay() ;
 *
 * // Less motion
 * const { isCalm , setCalm } = useDisplay() ;
 *
 * // More space in the texts, and the font made to be read
 * const { isReadable , isSpaced , setReadable , setSpaced } = useDisplay() ;
 * ```
 */
const useDisplay = () => use( DisplayContext ) ;

export default useDisplay ;
