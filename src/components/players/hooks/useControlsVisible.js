'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

/**
 * How long the controls stay after the last gesture, in milliseconds.
 * @type {number}
 */
const CONTROLS_DELAY = 3000 ;

/**
 * Whether the keyboard is on something inside an element.
 *
 * @param {?HTMLElement} element
 * @returns {boolean}
 */
const hasKeyboard = element => !!element?.querySelector( ':focus-visible' ) ;

/**
 * Whether the controls of a player are shown : always when it does not play,
 * then for a while after each gesture. They also stay while something holds
 * them — an open menu, a slider being dragged — and while the keyboard is on
 * one of them.
 *
 * @module components/players/hooks/useControlsVisible
 *
 * @param {Object} options
 * @param {number} [options.delay=3000] - In milliseconds.
 * @param {boolean} options.held - Something in use keeps them.
 * @param {boolean} options.playing
 * @param {React.RefObject<HTMLElement>} options.root - The player : the keyboard is looked for inside.
 * @returns {{ hide : Function , visible : boolean , wake : Function }}
 *
 * @example
 * ```jsx
 * const { visible , wake } = useControlsVisible( { held : menuOpen , playing : !media.paused , root } ) ;
 *
 * <div onPointerMove={ wake } ref={ root }>{ visible && controls }</div>
 * ```
 */
const useControlsVisible = ( { delay = CONTROLS_DELAY , held , playing , root } ) =>
{
    const [ awake , setAwake ] = useState( false ) ;

    const timer = useRef( 0 ) ;

    const hide = useCallback( () =>
    {
        if ( hasKeyboard( root.current ) )
        {
            return ;
        }

        clearTimeout( timer.current ) ;
        setAwake( false ) ;
    }
    , [ root ] ) ;

    const wake = useCallback( () =>
    {
        const expire = () =>
        {
            if ( hasKeyboard( root.current ) )
            {
                timer.current = setTimeout( expire , delay ) ;
                return ;
            }

            setAwake( false ) ;
        } ;

        clearTimeout( timer.current ) ;
        timer.current = setTimeout( expire , delay ) ;
        setAwake( true ) ;
    }
    , [ delay , root ] ) ;

    // The countdown starts again once it plays, and once nothing holds the controls any more.
    useEffect( () =>
    {
        if ( playing && !held )
        {
            wake() ;
        }
    }
    , [ held , playing , wake ] ) ;

    useEffect( () => () => clearTimeout( timer.current ) , [] ) ;

    return { hide , visible : !playing || held || awake , wake } ;
} ;

export default useControlsVisible ;
