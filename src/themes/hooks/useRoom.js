'use client' ;

/**
 * The room a page has once its texts are bigger : a screen of 1280 px at 200 % has the one of 640,
 * `'sm'`.
 *
 * @module themes/hooks/useRoom
 *
 * @returns {'xs'|'sm'|'md'|'lg'|'xl'|'xxl'|null} `null` at 100 %, or without a `display` provider : the classes by breakpoint are right as they are.
 *
 * @example
 * ```jsx
 * const room = useRoom() ;
 *
 * atRoom( { xs : 1 , md : 2 } , room ) ;
 * ```
 */

import { useCallback , useSyncExternalStore } from 'react' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import { breakpoints , breakpointsKeys , XXL } from '../enums/breakpoints' ;

const NOTHING = () => {} ;

const noRoom = () => null ;

const queryOf = ( key , scale ) => window.matchMedia?.( `(min-width: ${ Number.parseFloat( breakpoints[ key ] ) * scale }px)` ) ;

const useRoom = () =>
{
    const { scale } = useDisplay() ;

    const isLarger = scale > 1 ;

    const subscribe = useCallback( notify =>
    {
        if ( !isLarger )
        {
            return NOTHING ;
        }

        const queries = breakpointsKeys.map( key => queryOf( key , scale ) ) ;

        for ( const query of queries )
        {
            query?.addEventListener( 'change' , notify ) ;
        }

        return () =>
        {
            for ( const query of queries )
            {
                query?.removeEventListener( 'change' , notify ) ;
            }
        } ;
    }
    , [ isLarger , scale ] ) ;

    const read = () =>
    {
        if ( !isLarger )
        {
            return null ;
        }

        const key = breakpointsKeys.findLast( name => queryOf( name , scale )?.matches ) ?? 'xs' ;

        return key === XXL ? 'xxl' : key ;
    } ;

    return useSyncExternalStore( subscribe , read , noRoom ) ;
} ;

export default useRoom ;
