'use client' ;

/**
 * Toast notification hook.
 *
 * @module contexts/toasts/useToast
 */

import { use } from 'react' ;

import generateUUID from 'vegas-js-core/src/random/generateUUID' ;
import notEmpty     from 'vegas-js-core/src/strings/notEmpty' ;
import ucFirst      from 'vegas-js-core/src/strings/ucFirst' ;

import ToastContext from './context' ;

export { ERROR , INFO , SUCCESS , WARNING } from '../../themes/colors' ;

/**
 * How long a message shows, in milliseconds.
 * @type {number}
 */
const DELAY = 4000 ;

/**
 * How long it shows with an action : the time to read it, then to reach the button.
 * @type {number}
 */
const ACTION_DELAY = 8000 ;

/**
 * Toast notification hook.
 *
 * `toast( message , level , options )` takes the props of
 * {@link module:components/Alert}, and two of its own :
 *
 * - `delay` : how long this message shows, in milliseconds. `0` : until it is closed.
 * - `action` : `{ label , onAction }`, a button beside the close cross. One press
 *   closes the message and calls `onAction`, once. The time stops while the pointer
 *   or the focus is on the message. To take back what was just done, see
 *   {@link module:hooks/useUndo}.
 *
 * @param {Object} [options]
 * @param {number} [options.delay] - Auto-close delay in milliseconds : `4000`, and `8000` for a message with an action.
 * @param {boolean} [options.show=true] - Whether alert() shows a toast.
 * @returns {{ alert: Function , toast: Function }}
 *
 * @throws {Error} If used outside ToastProvider.
 *
 * @example
 * ```jsx
 * const { toast , alert } = useToast() ;
 *
 * // Simple toast
 * toast( 'Item saved!' , 'success' ) ;
 *
 * // With options
 * toast( 'Error occurred' , 'error' , { closable: false } ) ;
 *
 * // With a button, and its own delay
 * toast( 'Export ready' , 'success' , { action : { label : 'Open' , onAction : open } , delay : 10000 } ) ;
 *
 * // Alert with auto-capitalize
 * alert( 'operation completed' , 'success' ) ;
 *
 * // Custom delay
 * const { toast } = useToast({ delay: 6000 }) ;
 * ```
 */
const useToast = ({ delay : defaultDelay , show = true } = {}) =>
{
    const context = use( ToastContext ) ;

    if ( !context )
    {
        throw new Error( 'useToast must be used within a ToastProvider' ) ;
    }

    const { closeToast , openToast } = context ;

    const toast = ( message , level = null , settings = {} ) =>
    {
        const { action , delay = defaultDelay ?? ( action ? ACTION_DELAY : DELAY ) , ...options } = settings ?? {} ;

        const id = generateUUID() ;

        if ( action )
        {
            let taken = false ;

            // A leaving message still shows for a moment : its button works once.
            const onAction = () =>
            {
                if ( taken )
                {
                    return ;
                }

                taken = true ;
                closeToast( id )() ;
                action.onAction?.() ;
            } ;

            // The message keeps its own time, which a pointer may stop.
            openToast( id , message , level , { ...options , action : { ...action , onAction } , delay } ) ;
            return ;
        }

        openToast( id , message , level , options ) ;

        if ( delay > 0 )
        {
            setTimeout( closeToast( id ) , delay ) ;
        }
    } ;

    const alert = ( message , level ) =>
    {
        if ( show && notEmpty( message ) )
        {
            toast( ucFirst( message ) , level ) ;
        }
    } ;

    return { alert , toast } ;
} ;

export default useToast ;