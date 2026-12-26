'use client' ;

import { useState } from 'react' ;

import { motion } from 'motion/react' ;

import Alert from '../../components/Alert' ;

import getButtonClassNames from '../../themes/components/button' ;

import useApplePlatform from '../../hooks/useApplePlatform' ;

import usePausableTimeout from './usePausableTimeout' ;

/**
 * One message of {@link module:contexts/toasts/ToastProvider}. With an action, it
 * keeps its own time : the time stops while the reader is on it, with the pointer
 * or with the keyboard.
 *
 * @module contexts/toasts/Toast
 *
 * @param {Object}    props
 * @param {Function}  props.onClose
 * @param {React.Ref} [props.ref] - Asked by `AnimatePresence`, to take a leaving message out of the flow.
 * @param {import('./context').Toast} props.toast
 */
const Toast = ( { onClose , ref , toast : { level , message , options } } ) =>
{
    const { action , delay , ...rest } = options ?? {} ;

    const apple = useApplePlatform() ;

    const [ focused , setFocused ] = useState( false ) ;
    const [ hovered , setHovered ] = useState( false ) ;

    usePausableTimeout( onClose , action ? delay : 0 , focused || hovered ) ;

    const button = action && (
        <button
            aria-keyshortcuts = { action.undo ? ( apple ? 'Meta+Z' : 'Control+Z' ) : undefined }
            className         = { getButtonClassNames({
                beforeClassName : 'text-current border border-current/40 hover:bg-current/10' ,
                size            : 'sm' ,
                style           : 'ghost' ,
            }) }
            onClick           = { action.onAction }
            title             = { action.undo ? ( apple ? '⌘Z' : 'Ctrl+Z' ) : undefined }
            type              = "button"
        >
            { action.label }
        </button>
    ) ;

    return (
        <motion.div
            animate        = {{ opacity : 1 , scale : 1 , y : 0 }}
            className      = "w-80 min-w-80 pointer-events-auto"
            exit           = {{ opacity : 0 , scale : 0.8 , x : 100 }}
            initial        = {{ opacity : 0 , scale : 0.8 , y : -20 }}
            layout
            onBlur         = { () => setFocused( false ) }
            onFocus        = { () => setFocused( true ) }
            onPointerEnter = { () => setHovered( true ) }
            onPointerLeave = { () => setHovered( false ) }
            ref            = { ref }
            transition     = {{ duration : 0.2 , ease : 'easeOut' }}
        >
            <Alert
                action          = { button }
                level           = { level }
                onClose         = { onClose }
                showIcon
                showCloseButton
                { ...rest }
            >
                { message }
            </Alert>
        </motion.div>
    ) ;
} ;

Toast.displayName = 'Toast' ;

export default Toast ;
