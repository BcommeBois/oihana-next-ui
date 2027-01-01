'use client' ;

import { useCallback , useLayoutEffect , useState , useSyncExternalStore } from 'react' ;

import isObject from 'vegas-js-core/src/isPlainObject' ;

import useDisplay from '../../../contexts/display/useDisplay' ;

import useStoredValue from '../../../hooks/useStoredValue' ;

import { DRAWER , OPEN , RAIL , SIDEBAR_ATTRIBUTE , TABLET , WIDE , resolveSidebarState , sidebarQueries } from './sidebarState' ;

/** No choice yet. */
const NONE = {} ;

const onServer = () => null ;

/**
 * The state of the folding side menu, written on `<html>` for the styles to read.
 *
 * @module display/ui/rail/useSidebarState
 *
 * @param {Object} options
 * @param {string} [options.breakpoint] - Where the menu leaves the drawer.
 * @param {string} [options.storageKey] - Where the choice is kept. Without one, it lasts as long as the page.
 * @param {string} [options.wide]       - Where the menu is open by default.
 *
 * @returns {{ giveBack : Function , lend : Function , lent : boolean , state : ?string , toggle : Function }}
 *          `state` is `null` until the page is hydrated. `lend` opens the menu for a moment, and `giveBack`
 *          folds it again : the choice of the reader stays what it was.
 */
const useSidebarState = ( { breakpoint , storageKey , wide } ) =>
{
    const { scale } = useDisplay() ;

    const { beside , large } = sidebarQueries( { breakpoint , scale , wide } ) ;

    const subscribe = useCallback( notify =>
    {
        const queries = [ beside , large ].map( query => window.matchMedia( query ) ) ;

        for ( const query of queries )
        {
            query.addEventListener( 'change' , notify ) ;
        }

        return () =>
        {
            for ( const query of queries )
            {
                query.removeEventListener( 'change' , notify ) ;
            }
        } ;
    }
    , [ beside , large ] ) ;

    const readZone = () => !window.matchMedia( beside ).matches ? DRAWER : window.matchMedia( large ).matches ? WIDE : TABLET ;

    const zone = useSyncExternalStore( subscribe , readZone , onServer ) ;

    const [ stored , save ]       = useStoredValue( storageKey , NONE , { accept : isObject , cookie : false } ) ;
    const [ memory , setMemory ]  = useState( NONE ) ;
    const [ lentZone , setLentZone ] = useState( null ) ;

    // Another width, another choice : what was lent is given back.
    if ( lentZone !== null && lentZone !== zone )
    {
        setLentZone( null ) ;
    }

    const kept  = storageKey ? stored : memory ;
    const lent  = lentZone !== null && lentZone === zone ;
    const state = zone === null ? null : lent ? OPEN : resolveSidebarState( zone , kept ) ;

    useLayoutEffect( () =>
    {
        if ( state )
        {
            document.documentElement.setAttribute( SIDEBAR_ATTRIBUTE , state ) ;
        }
    }
    , [ state ] ) ;

    const toggle = () =>
    {
        if ( zone === null || zone === DRAWER )
        {
            return ;
        }

        const next = { ...kept , [ zone ] : state === RAIL ? OPEN : RAIL } ;

        setLentZone( null ) ;
        setMemory( next ) ;
        save( next ) ;
    } ;

    return {
        giveBack : () => setLentZone( null ) ,
        lend     : () => setLentZone( zone ) ,
        lent ,
        state ,
        toggle ,
    } ;
} ;

export default useSidebarState ;
