'use client' ;

/**
 * « Undo » and « Redo » for what is done on a map.
 *
 * @module components/maps/MapUndo
 * @private
 */

import { useEffect , useRef } from 'react' ;

import { MdRedo , MdUndo } from 'react-icons/md' ;

import isEditableTarget from '../../helpers/keyboard/isEditableTarget' ;
import matchesHotkey    from '../../helpers/keyboard/matchesHotkey' ;
import parseHotkey      from '../../helpers/keyboard/parseHotkey' ;
import useApplePlatform from '../../hooks/useApplePlatform' ;

import Button from '../Button' ;

import { useMapInstance } from './context' ;

const APPLE = { redo : [ 'meta+shift+z' ] , undo : [ 'meta+z' ] } ;
const OTHER = { redo : [ 'ctrl+y' , 'ctrl+shift+z' ] , undo : [ 'ctrl+z' ] } ;

/**
 * Two buttons, and their keys : ⌘Z and ⇧⌘Z on a Mac, Ctrl+Z and Ctrl+Y elsewhere.
 *
 * The keys are for the map used last : a click or the focus anywhere else gives them
 * back to the page.
 *
 * @param {Object} props
 * @param {boolean} props.canRedo
 * @param {boolean} props.canUndo
 * @param {string} [props.className] - On each button.
 * @param {{ redo ?: string , undo ?: string }} [props.labels]
 * @param {Function} props.onRedo
 * @param {Function} props.onUndo
 * @param {string} [props.style] - The style of the buttons.
 */
const MapUndo = ( { canRedo , canUndo , className , labels , onRedo , onUndo , style } ) =>
{
    const map   = useMapInstance() ;
    const apple = useApplePlatform() ;

    const redo = labels?.redo ?? 'Redo' ;
    const undo = labels?.undo ?? 'Undo' ;

    // Read at the time of the key : the page is not listened to again at each step.
    const actions = useRef( null ) ;

    actions.current = { redo : canRedo ? onRedo : null , undo : canUndo ? onUndo : null } ;

    useEffect( () =>
    {
        const container = map?.getContainer() ;

        if ( !container )
        {
            return undefined ;
        }

        // Followed rather than asked to the focus, which a button loses once it is disabled.
        let used = container.contains( document.activeElement ) ;

        const follow = ( { target } ) => { used = container.contains( target ) ; } ;

        const keys = Object.entries( apple ? APPLE : OTHER ).flatMap( ( [ name , list ] ) => list.map( text => ( { hotkey : parseHotkey( text ) , name } ) ) ) ;

        const onKeyDown = event =>
        {
            // A key held down would undo everything at once.
            if ( !used || event.defaultPrevented || event.repeat || isEditableTarget( event.target ) )
            {
                return ;
            }

            const run = actions.current[ keys.find( ( { hotkey } ) => matchesHotkey( event , hotkey ) )?.name ] ;

            if ( run )
            {
                event.preventDefault() ;
                run() ;
            }
        } ;

        // Heard on the way down : the map comes before a message that can be undone.
        document.addEventListener( 'focusin' , follow , true ) ;
        document.addEventListener( 'keydown' , onKeyDown , true ) ;
        document.addEventListener( 'pointerdown' , follow , true ) ;

        return () =>
        {
            document.removeEventListener( 'focusin' , follow , true ) ;
            document.removeEventListener( 'keydown' , onKeyDown , true ) ;
            document.removeEventListener( 'pointerdown' , follow , true ) ;
        } ;
    }
    , [ apple , map ] ) ;

    return (
        <>
            <Button
                aria-keyshortcuts = { apple ? 'Meta+Z' : 'Control+Z' }
                className         = { className }
                disabled          = { !canUndo }
                icon              = { MdUndo }
                onClick           = { onUndo }
                shape             = "square"
                size              = "sm"
                style             = { style }
                title             = { `${ undo } (${ apple ? '⌘Z' : 'Ctrl+Z' })` }
            />
            <Button
                aria-keyshortcuts = { apple ? 'Meta+Shift+Z' : 'Control+Y' }
                className         = { className }
                disabled          = { !canRedo }
                icon              = { MdRedo }
                onClick           = { onRedo }
                shape             = "square"
                size              = "sm"
                style             = { style }
                title             = { `${ redo } (${ apple ? '⇧⌘Z' : 'Ctrl+Y' })` }
            />
        </>
    ) ;
} ;

MapUndo.displayName = 'MapUndo' ;

export default MapUndo ;
