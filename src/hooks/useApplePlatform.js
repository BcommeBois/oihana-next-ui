'use client' ;

import { useSyncExternalStore } from 'react' ;

import isApplePlatform from '../helpers/keyboard/isApplePlatform' ;

/**
 * The keyboard does not change while the page is open.
 *
 * @returns {function(): void}
 */
const subscribe = () => () => {} ;

const isServerApple = () => false ;

/**
 * Whether the keyboard has a ⌘ key where the others have Ctrl. `false` on the
 * server and until the page is hydrated, so that both draw the same.
 *
 * @module hooks/useApplePlatform
 *
 * @returns {boolean}
 *
 * @example
 * ```jsx
 * const apple = useApplePlatform() ;
 *
 * useHotkeys( { [ apple ? 'meta+k' : 'ctrl+k' ] : openSearch } ) ;
 *
 * return <Kbd keys={ [ apple ? '⌘' : 'Ctrl' , 'K' ] } /> ;
 * ```
 */
const useApplePlatform = () => useSyncExternalStore( subscribe , () => isApplePlatform() , isServerApple ) ;

export default useApplePlatform ;
