'use client' ;

/**
 * ImageCropperModal — the {@link module:components/media/ImageCropper} in a dialog, with
 * its two buttons : give up, or crop. On a phone it covers the whole screen.
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`. `onCrop` gets
 * the new file with what was done, and the dialog closes ; when the file could not be
 * written, it stays open and says why. The frame starts afresh each time it opens.
 *
 * @module components/media/ImageCropperModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>Crop</Button>
 *
 * <ImageCropperModal file={ avatar } onCrop={ ( { file } ) => setAvatar( file ) } ref={ modalRef } resize={ { maxSize : 512 } } round />
 * ```
 */

import { useEffect , useLayoutEffect , useRef , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDialogOpen from '../../hooks/useDialogOpen' ;
import useMergeRefs  from '../../hooks/useMergeRefs' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

import ModalFooter  from '../modals/ModalFooter' ;
import ViewerDialog from '../modals/ViewerDialog' ;

import ImageCropper from './ImageCropper' ;

/**
 * What the dialog holds while it is open.
 */
const Content = ( { agree , className , cropperRef , dialog , labels , next , onCrop , ...rest } ) =>
{
    const [ busy   , setBusy   ] = useState( false ) ;
    const [ failed , setFailed ] = useState( false ) ;
    const [ ready  , setReady  ] = useState( false ) ;

    const handle = useRef( null ) ;
    const ref    = useMergeRefs( handle , cropperRef ) ;

    // Closed while the file was being written : it is not wanted any more.
    const open = useRef( false ) ;

    useEffect( () =>
    {
        open.current = true ;
        return () =>
        {
            open.current = false ;
        } ;
    }
    , [] ) ;

    const keep = async goesOn =>
    {
        setBusy( true ) ;
        setFailed( false ) ;

        try
        {
            const result = await handle.current.crop() ;

            if ( open.current )
            {
                onCrop?.( goesOn ? { ...result , next : true } : result ) ;
                dialog.close() ;
            }
        }
        catch
        {
            setFailed( true ) ;
        }

        setBusy( false ) ;
    } ;

    return (
        <>
            <ImageCropper
                { ...rest }
                className = { cn( 'min-h-0 flex-1' , className ) }
                onChange  = { value =>
                {
                    setReady( true ) ;
                    rest.onChange?.( value ) ;
                } }
                ref       = { ref }
            />
            <ModalFooter
                agree          = { agree ?? labels.crop ?? 'Crop' }
                agreeBusyLabel = { labels.cropping ?? 'Cropping…' }
                agreeDisabled  = { !ready }
                busy           = { busy }
                className      = "border-t border-base-300"
                disagree       = { labels.cancel ?? 'Cancel' }
                onAgree        = { () => keep( false ) }
                onDisagree     = { () => dialog.close() }
                start          = { next && <Button disabled={ !ready || busy } onClick={ () => keep( true ) } size="sm" style="outline">{ next }</Button> }
                status         = { failed ? <span className="text-error" role="alert">{ labels.failed ?? 'The image could not be written. Try again.' }</span> : null }
            />
        </>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.agree] - The words of the button that crops. Defaults to the i18n `crop`.
 * @param {string} [props.className] - Classes on the dialog.
 * @param {string} [props.cropperClassName] - Classes on the cropper.
 * @param {React.Ref} [props.cropperRef] - The handle of the cropper, `null` while the dialog is closed.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint the dialog covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {string} [props.maxWidth='max-w-3xl'] - The width of the modal (`'modal'`).
 * @param {string} [props.next] - The words of a second button, that keeps the image for another step : `onCrop` then gets `next : true` too.
 * @param {Function} [props.onClose] - Called when the dialog closes, cropped or not.
 * @param {Function} [props.onCrop] - `( { file , crop , rotation , flip , width , height , next? } ) => void`.
 * @param {string} [props.path='components.imageCropper'] - i18n path of the labels.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {React.ReactNode} [props.title] - Defaults to the i18n `title`.
 * @param {string} [props.width] - The width of the panel (`'panel'`).
 * @param {Object} [props.cropperProps] - Every other prop goes to {@link module:components/media/ImageCropper}.
 * @returns {React.JSX.Element}
 */
const ImageCropperModal =
({
    agree ,
    className ,
    cropperClassName ,
    cropperRef ,
    fullScreenBreakpoint ,
    icon ,
    maxWidth = 'max-w-3xl' ,
    next ,
    onClose ,
    onCrop ,
    path     = 'components.imageCropper' ,
    presentation ,
    ref ,
    title ,
    width ,
    ...cropperProps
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
            fullScreenBreakpoint = { fullScreenBreakpoint }
            icon                 = { icon }
            maxWidth             = { maxWidth }
            onClose              = { onClose }
            presentation         = { presentation }
            ref                  = { ref }
            title                = { title ?? labels.title ?? 'Crop the image' }
            width                = { width }
        >
            <div className="flex min-h-0 flex-1 flex-col" ref={ frame }>
                { open && <Content { ...cropperProps } agree={ agree } className={ cropperClassName } cropperRef={ cropperRef } dialog={ dialog } labels={ labels } next={ next } onCrop={ onCrop } path={ path } /> }
            </div>
        </ViewerDialog>
    ) ;
} ;

ImageCropperModal.displayName = 'ImageCropperModal' ;

export default ImageCropperModal ;
