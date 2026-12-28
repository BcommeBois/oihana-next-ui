'use client' ;

import { useLayoutEffect , useRef } from 'react' ;

import prefersReducedMotion from '../../../themes/helpers/prefersReducedMotion' ;

import { RAIL } from './sidebarState' ;

const TIMING = { duration : 300 , easing : 'cubic-bezier(.3, 1.2, .4, 1)' } ;

/** The mark is drawn by the entry itself, so that it is in its place before any script. */
const PARTS = [ '::before' , '::after' ] ;

const middle = element =>
{
    const { height , top } = element.getBoundingClientRect() ;

    return top + height / 2 ;
} ;

/** How far a mark still on its way is from its entry. */
const offset = element => Number.parseFloat( getComputedStyle( element , PARTS[ 0 ] ).translate.split( ' ' )[ 1 ] ) || 0 ;

/**
 * Slides the mark of the open page from the entry it leaves to the new one. Nothing slides at
 * the first display, when the menu folds, nor for a reader who asked for less motion.
 *
 * @module display/ui/rail/useSlidingMark
 *
 * @param {React.RefObject<?HTMLElement>} sideRef - The menu, `data-live` once it may move.
 * @param {React.RefObject<?HTMLElement>} listRef - The list that holds the entries.
 * @param {?string} state - `open`, `rail` or `drawer`.
 */
const useSlidingMark = ( sideRef , listRef , state ) =>
{
    const last = useRef( null ) ;

    // On every render : the entries say which one is marked, whatever changed it.
    useLayoutEffect( () =>
    {
        const before = last.current ;
        const entry  = listRef.current?.querySelector( state === RAIL ? '[data-rail-mark]' : '[data-open-mark]' ) ;

        if ( entry && entry === before?.entry && state === before.state )
        {
            return ;
        }

        last.current = { entry , moves : [] , state } ;

        const from = before?.entry ;
        const live = sideRef.current?.hasAttribute( 'data-live' ) ;

        const start = live && entry && from?.offsetHeight > 0 && state === before.state && !prefersReducedMotion()
                    ? middle( from ) + offset( from ) - middle( entry )
                    : 0 ;

        for ( const move of before?.moves ?? [] )
        {
            move.cancel() ;
        }

        if ( start !== 0 )
        {
            last.current.moves = PARTS.map( pseudoElement => entry.animate( { translate : [ `0 ${ start }px` , '0 0' ] } , { ...TIMING , pseudoElement } ) ) ;
        }
    } ) ;
} ;

export default useSlidingMark ;
