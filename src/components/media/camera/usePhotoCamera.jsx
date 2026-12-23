'use client' ;

import { useState } from 'react' ;

import useModal from '../../modals/hooks/useModal' ;
import Detached from '../preview/Detached' ;

const load = () => import( '../CameraCaptureModal' ).then( module => module.default ) ;

const ALWAYS = 'always' ;

/**
 * Whether the finger is what the reader uses first : a phone, a tablet. Its system has a
 * camera of its own, better than ours.
 */
const hasFinger = () => globalThis.matchMedia?.( '(pointer: coarse)' ).matches === true ;

/**
 * The camera of a list of photos, in a dialog loaded at the first press.
 *
 * @module components/media/camera/usePhotoCamera
 *
 * @param {boolean|'always'|Object} [webcam=false] - The props of {@link module:components/media/CameraCaptureModal}, and `always`.
 * @param {Object} props - Those of the dialog the list decides : `max`, `onCapture`, `onChooseFile`.
 * @returns {{ failed : boolean , loading : boolean , modal : React.ReactNode , open : Function , wanted : Function }} `wanted()` says whether the dialog is for this device.
 */
const usePhotoCamera = ( webcam = false , props = {} ) =>
{
    const { always = webcam === ALWAYS , ...settings } = typeof webcam === 'object' && webcam ? webcam : {} ;

    const [ Modal   , setModal   ] = useState( null ) ;
    const [ failed  , setFailed  ] = useState( false ) ;
    const [ loading , setLoading ] = useState( false ) ;

    const { modalRef , open : show } = useModal() ;

    const open = async () =>
    {
        setFailed( false ) ;

        if ( !Modal )
        {
            setLoading( true ) ;

            const loaded = await load().catch( () => null ) ;

            setLoading( false ) ;

            if ( !loaded )
            {
                setFailed( true ) ;
                return ;
            }

            setModal( () => loaded ) ;
        }

        // Kept by the hook until the dialog is there.
        show() ;
    } ;

    return {
        failed ,
        loading ,
        modal  : Modal ? <Detached><Modal { ...settings } { ...props } ref={ modalRef } /></Detached> : null ,
        open ,
        wanted : () => Boolean( webcam ) && ( always || !hasFinger() ) ,
    } ;
} ;

export default usePhotoCamera ;
