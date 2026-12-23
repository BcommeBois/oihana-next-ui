'use client' ;

/**
 * CameraCaptureModal — the {@link module:components/media/CameraCapture} in a dialog. On
 * a small screen it covers the whole of it.
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`. It closes once
 * the photo is kept, or once `max` of them are, `onCapture` being called for each. The
 * camera stops when it closes.
 *
 * @module components/media/CameraCaptureModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>Take a photo</Button>
 *
 * <CameraCaptureModal onCapture={ ( { file } ) => add( file ) } ref={ modalRef } />
 * ```
 */

import { useLayoutEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDialogOpen from '../../hooks/useDialogOpen' ;

import ModalFooter  from '../modals/ModalFooter' ;
import ViewerDialog from '../modals/ViewerDialog' ;

import CameraCapture from './CameraCapture' ;

/**
 * What the dialog holds while it is open.
 */
const Content = ( { dialog , labels , max , onCapture , onChooseFile , ...rest } ) =>
{
    const [ kept , setKept ] = useState( 0 ) ;

    // How many there was room for at the opening : the list of the host grows with each photo.
    const [ wanted ] = useState( max ) ;

    return (
        <>
            <CameraCapture
                { ...rest }
                autoFocus
                className    = "flex-1"
                onCapture    = { photo =>
                {
                    onCapture?.( photo ) ;
                    setKept( kept + 1 ) ;

                    if ( kept + 1 >= wanted )
                    {
                        dialog.close() ;
                    }
                } }
                onChooseFile = { onChooseFile && ( () =>
                {
                    dialog.close() ;
                    onChooseFile() ;
                } ) }
            />
            { wanted > 1 && (
                <ModalFooter
                    className  = "border-t border-base-300"
                    disagree   = { kept > 0 ? labels.done ?? 'Done' : labels.cancel ?? 'Cancel' }
                    onDisagree = { () => dialog.close() }
                    status     = { <span aria-live="polite" className="tabular-nums">{ format( labels.count ?? '{0} / {1}' , kept , wanted ) }</span> }
                />
            ) }
        </>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes on the dialog.
 * @param {number} [props.countdown=0] - The seconds between the press and the photo.
 * @param {'user'|'environment'} [props.facingMode='user'] - The side of the camera, where there are two.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint the dialog covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {number} [props.max=1] - How many photos before it closes by itself.
 * @param {string} [props.maxWidth='max-w-3xl'] - The width of the modal (`'modal'`).
 * @param {boolean} [props.mirror=true] - Show what faces the reader as in a mirror. The photo never is.
 * @param {Function} [props.onCapture] - `( { file , height , width } ) => void`, for each photo kept.
 * @param {Function} [props.onChooseFile] - Shows a « Choose a file » button ; called once the dialog is closed, in the same press : a file input can be clicked.
 * @param {Function} [props.onClose] - Called when the dialog closes, with a photo or not.
 * @param {string} [props.path='components.cameraCapture'] - i18n path of the labels.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {React.ReactNode} [props.title] - Defaults to the i18n `title`.
 * @param {string} [props.width] - The width of the panel (`'panel'`).
 * @returns {React.JSX.Element}
 */
const CameraCaptureModal =
({
    className ,
    fullScreenBreakpoint ,
    icon ,
    max      = 1 ,
    maxWidth = 'max-w-3xl' ,
    onClose ,
    path     = 'components.cameraCapture' ,
    presentation ,
    ref ,
    title ,
    width ,
    ...cameraProps
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const frame = useRef( null ) ;

    const [ dialog , setDialog ] = useState( null ) ;

    const open = useDialogOpen( dialog ) ;

    useLayoutEffect( () =>
    {
        setDialog( frame.current?.closest( 'dialog' ) ?? null ) ;
    }
    , [] ) ;

    return (
        <ViewerDialog
            className            = { className }
            fit
            fullScreenBreakpoint = { fullScreenBreakpoint }
            icon                 = { icon }
            maxWidth             = { maxWidth }
            onClose              = { onClose }
            presentation         = { presentation }
            ref                  = { ref }
            title                = { title ?? labels.title ?? 'Take a photo' }
            width                = { width }
        >
            <div className="flex min-h-0 flex-1 flex-col" ref={ frame }>
                { open && <Content { ...cameraProps } dialog={ dialog } labels={ labels } max={ max } path={ path } /> }
            </div>
        </ViewerDialog>
    ) ;
} ;

CameraCaptureModal.displayName = 'CameraCaptureModal' ;

export default CameraCaptureModal ;
