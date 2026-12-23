/**
 * Runs one hook without a page : its state, its refs and its effects are kept from
 * one render to the next, as React does for a component.
 *
 * It is enough for a hook that holds a state and calls functions of the host. It
 * does not batch, and knows the hooks below only.
 */
import React from 'react' ;

const INTERNALS = '__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE' ;

const changed = ( before , after ) => !before || !after || after.some( ( value , rank ) => !Object.is( value , before[ rank ] ) ) ;

export const runHook = hook =>
{
    const cells = [] ;

    let rank    = 0 ;
    let effects = [] ;
    let current ;

    const cell = make => cells[ rank++ ] ??= make() ;

    const dispatcher =
    {
        useEffect : ( run , deps ) => { effects.push( { deps , run , slot : cell( () => ( {} ) ) } ) ; } ,
        useRef    : initial => cell( () => ( { current : initial } ) ) ,
        useState  : initial =>
        {
            const slot = cell( () => ( { value : typeof initial === 'function' ? initial() : initial } ) ) ;

            slot.set ??= next =>
            {
                slot.value = typeof next === 'function' ? next( slot.value ) : next ;
                render() ;
            } ;

            return [ slot.value , slot.set ] ;
        } ,
    } ;

    const render = () =>
    {
        const before = React[ INTERNALS ].H ;

        rank    = 0 ;
        effects = [] ;

        React[ INTERNALS ].H = dispatcher ;

        try
        {
            current = hook() ;
        }
        finally
        {
            React[ INTERNALS ].H = before ;
        }

        for ( const { deps , run , slot } of effects )
        {
            if ( changed( slot.deps , deps ) )
            {
                slot.clean?.() ;
                slot.deps  = deps ;
                slot.clean = run() ;
            }
        }
    } ;

    render() ;

    return {
        get current() { return current ; } ,
        unmount : () => { for ( const slot of cells ) { slot.clean?.() ; } } ,
    } ;
} ;
