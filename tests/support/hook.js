/**
 * Runs one hook without a page : its state, its refs and its effects are kept from
 * one render to the next, as React does for a component.
 *
 * It is enough for a hook that holds a state and calls functions of the host. It
 * draws for each state set out of an effect, and knows the hooks below only.
 */
import React from 'react' ;

const INTERNALS = '__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE' ;

/** The first element of a tree a component returned that answers `match`. */
export const findElement = ( tree , match ) =>
{
    if ( Array.isArray( tree ) )
    {
        for ( const branch of tree )
        {
            const found = findElement( branch , match ) ;

            if ( found )
            {
                return found ;
            }
        }

        return null ;
    }

    if ( !React.isValidElement( tree ) )
    {
        return null ;
    }

    return match( tree ) ? tree : findElement( Object.values( tree.props ) , match ) ;
} ;

const changed = ( before , after ) => !before || !after || after.some( ( value , rank ) => !Object.is( value , before[ rank ] ) ) ;

/**
 * `contexts` gives the value of a context, as a provider would. `batched` draws once for the states set
 * together, a moment later : the order in which a page hears of them is then the one of React.
 */
export const runHook = ( hook , contexts = new Map() , { batched = false } = {} ) =>
{
    const cells = [] ;

    let rank    = 0 ;
    let effects = [] ;
    let current ;

    const cell = make => cells[ rank++ ] ??= make() ;

    const read = context => ( contexts.has( context ) ? contexts.get( context ) : context._currentValue ) ;

    const dispatcher =
    {
        use         : read ,
        useCallback : ( run , deps ) =>
        {
            const slot = cell( () => ( {} ) ) ;

            if ( changed( slot.deps , deps ) )
            {
                slot.deps = deps ;
                slot.run  = run ;
            }

            return slot.run ;
        } ,
        useContext : read ,
        useEffect : ( run , deps ) => { effects.push( { deps , run , slot : cell( () => ( {} ) ) } ) ; } ,
        useId     : () => cell( () => `id-${ rank }` ) ,
        useLayoutEffect : ( run , deps ) => { effects.push( { deps , run , slot : cell( () => ( {} ) ) } ) ; } ,
        useMemo   : ( make , deps ) =>
        {
            const slot = cell( () => ( {} ) ) ;

            if ( changed( slot.deps , deps ) )
            {
                slot.deps  = deps ;
                slot.value = make() ;
            }

            return slot.value ;
        } ,
        useRef    : initial => cell( () => ( { current : initial } ) ) ,
        useState  : initial =>
        {
            const slot = cell( () => ( { value : typeof initial === 'function' ? initial() : initial } ) ) ;

            slot.set ??= next =>
            {
                const value = typeof next === 'function' ? next( slot.value ) : next ;

                // The same value draws nothing again, as in React.
                if ( !Object.is( value , slot.value ) )
                {
                    slot.value = value ;
                    update() ;
                }
            } ;

            return [ slot.value , slot.set ] ;
        } ,
        useSyncExternalStore : ( subscribe , getSnapshot , getServerSnapshot = getSnapshot ) =>
        {
            const slot = cell( () => ( {} ) ) ;

            // The first draw is the one of the server, then the store is read, as on a page React hydrates.
            slot.value = slot.check ? getSnapshot() : getServerSnapshot() ;

            slot.check = () =>
            {
                if ( !Object.is( slot.value , getSnapshot() ) )
                {
                    slot.value = getSnapshot() ;
                    update() ;
                }
            } ;

            effects.push
            ( {
                deps : [ subscribe ] ,
                run  : () =>
                {
                    slot.check() ;
                    return subscribe( () => slot.check() ) ;
                } ,
                slot ,
            } ) ;

            return slot.value ;
        } ,
    } ;

    // A state set by an effect waits for the others, as in React : one of them would run with the values of before.
    let busy  = false ;
    let dirty = false ;

    const update = () =>
    {
        if ( batched && !busy )
        {
            if ( !dirty )
            {
                queueMicrotask( draw ) ;
            }

            dirty = true ;
            return ;
        }

        draw() ;
    } ;

    const draw = () =>
    {
        dirty = true ;

        if ( busy )
        {
            return ;
        }

        busy = true ;

        try
        {
            while ( dirty )
            {
                dirty = false ;
                render() ;
            }
        }
        finally
        {
            busy = false ;
        }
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

    draw() ;

    return {
        get current() { return current ; } ,
        // Draws the states that wait, as `flushSync` does.
        flush   : () => { if ( dirty ) { draw() ; } } ,
        // Draws again, as a parent does.
        render  : draw ,
        unmount : () => { for ( const slot of cells ) { slot.clean?.() ; } } ,
    } ;
} ;
