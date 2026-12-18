'use client' ;

import { useState } from 'react' ;

import selectionRange from '../helpers/selections/selectionRange' ;
import selectionState , { SELECTION_ALL } from '../helpers/selections/selectionState' ;

/**
 * No key selected.
 * @type {Set<string|number>}
 */
const EMPTY = Object.freeze( new Set() ) ;

/**
 * The selection of a list : which rows are ticked, to act on them together —
 * move them, delete them, send them.
 *
 * It holds keys and nothing else : which rows exist, in which order, and what
 * an action does with the keys are the caller's. It is not
 * {@link module:hooks/useSelectionDiff}, which measures what changed against a
 * saved state (attach this, detach that) ; here nothing is saved, the
 * selection is ticked, acted upon, then cleared.
 *
 * - **Shift + click** — `toggleRange( key , keys )` selects from the anchor (the
 *   last key ticked or unticked without Shift) to `key`, in the order of
 *   `keys`, the list as it is on screen. Without an anchor, the key alone.
 * - **« Select all »** — `stateOf( keys )` tells the box `all`, `some` or `none`
 *   ({@link module:helpers/selections/selectionState}) ; `toggleAll( keys )`
 *   selects them all, or unselects them when they all were.
 * - **A list that changes** — pass `resetKey` (the search, the sort, the folder,
 *   a generation counter) : when it changes, the selection is empty. Read, not
 *   cleared by an effect, so the render that shows the new list never shows the
 *   old selection.
 * - **After an action** — `keep( keys )` keeps only those keys : the rows an
 *   action refused stay ticked, the others go.
 *
 * Every change makes a NEW `Set` : `selected` can sit in a dependency list.
 * Changes are queued like any state update : several in one handler add up.
 *
 * @module hooks/useSelection
 *
 * @param {Object}   [options]
 * @param {*}        [options.resetKey] - When it changes, the selection empties.
 *
 * @returns {{
 *   active      : boolean ,
 *   anchor      : ?(string|number) ,
 *   clear       : Function ,
 *   count       : number ,
 *   deselect    : Function ,
 *   has         : Function ,
 *   keep        : Function ,
 *   keys        : Array<string|number> ,
 *   select      : Function ,
 *   selected    : Set<string|number> ,
 *   stateOf     : Function ,
 *   toggle      : Function ,
 *   toggleAll   : Function ,
 *   toggleRange : Function ,
 * }} `toggle( key , next )` sets one key, `next` omitted flips it ; `select( keys )` and `deselect( keys )` add or take away several ; `keys` is the selection as an array, in the order it was made.
 *
 * @example
 * ```jsx
 * const selection = useSelection( { resetKey : search } ) ;
 *
 * const onClick = ( event , key ) => event.shiftKey ? selection.toggleRange( key , rows.map( row => row.id ) ) : selection.toggle( key ) ;
 *
 * <Checkbox checked={ selection.stateOf( ids ) === 'all' } indeterminate={ selection.stateOf( ids ) === 'some' } onChange={ () => selection.toggleAll( ids ) } />
 * ```
 */
const useSelection = ( { resetKey } = {} ) =>
{
    const [ state , setState ] = useState( () => ( { anchor : null , resetKey , selected : EMPTY } ) ) ;

    const current  = Object.is( state.resetKey , resetKey ) ? state : { anchor : null , resetKey , selected : EMPTY } ;
    const selected = current.selected ;

    const change = ( make , anchor ) =>
    {
        setState( previous =>
        {
            const base = Object.is( previous.resetKey , resetKey ) ? previous : { anchor : null , resetKey , selected : EMPTY } ;

            const next       = make( base.selected , base.anchor ) ;
            const nextAnchor = anchor === undefined ? base.anchor : anchor ;

            if ( base === previous && next === base.selected && nextAnchor === base.anchor )
            {
                return previous ;
            }

            return { anchor : nextAnchor , resetKey , selected : next } ;
        } ) ;
    } ;

    const toggle = ( key , next ) =>
    {
        change( previous =>
        {
            const on = next === undefined ? !previous.has( key ) : next === true ;

            if ( on === previous.has( key ) )
            {
                return previous ;
            }

            const copy = new Set( previous ) ;

            if ( on )
            {
                copy.add( key ) ;
            }
            else
            {
                copy.delete( key ) ;
            }

            return copy ;
        }
        , key ) ;
    } ;

    const select = keys =>
    {
        change( previous =>
        {
            const list = Array.from( keys ?? [] ).filter( key => !previous.has( key ) ) ;

            if ( list.length === 0 )
            {
                return previous ;
            }

            return new Set( [ ...previous , ...list ] ) ;
        } ) ;
    } ;

    const deselect = keys =>
    {
        change( previous =>
        {
            const out = new Set( keys ?? [] ) ;

            if ( ![ ...previous ].some( key => out.has( key ) ) )
            {
                return previous ;
            }

            return new Set( [ ...previous ].filter( key => !out.has( key ) ) ) ;
        } ) ;
    } ;

    const toggleRange = ( key , keys ) =>
    {
        change( ( previous , anchor ) =>
        {
            const list = selectionRange( keys , anchor , key ).filter( item => !previous.has( item ) ) ;

            return list.length === 0 ? previous : new Set( [ ...previous , ...list ] ) ;
        } ) ;
    } ;

    const stateOf = keys => selectionState( selected , keys ) ;

    const toggleAll = keys =>
    {
        if ( selectionState( selected , keys ) === SELECTION_ALL )
        {
            deselect( keys ) ;
            return ;
        }

        select( keys ) ;
    } ;

    const keep = keys =>
    {
        change( previous =>
        {
            const held = new Set( keys ?? [] ) ;

            const next = [ ...previous ].filter( key => held.has( key ) ) ;

            return next.length === previous.size ? previous : ( next.length === 0 ? EMPTY : new Set( next ) ) ;
        } ) ;
    } ;

    const clear = () =>
    {
        change( previous => ( previous.size === 0 ? previous : EMPTY ) , null ) ;
    } ;

    return {
        active   : selected.size > 0 ,
        anchor   : current.anchor ,
        clear ,
        count    : selected.size ,
        deselect ,
        has      : key => selected.has( key ) ,
        keep ,
        keys     : [ ...selected ] ,
        select ,
        selected ,
        stateOf ,
        toggle ,
        toggleAll ,
        toggleRange ,
    } ;
} ;

export default useSelection ;
