'use client' ;

/**
 * ImageAnnotatorModal — the {@link module:components/media/ImageAnnotator} in a dialog
 * that covers the window, with its two buttons : give up, or keep the image.
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`. `onSave` gets the
 * new file with its annotations, and the dialog closes ; when the file could not be
 * written, it stays open and says why. It starts afresh each time it opens.
 *
 * Once something is drawn, Escape and a press beside the dialog do not close it : the
 * work would be lost by mistake. « Cancel » and the cross do.
 *
 * @module components/media/ImageAnnotatorModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>Annotate</Button>
 *
 * <ImageAnnotatorModal file={ capture } onSave={ ( { file } ) => setCapture( file ) } ref={ modalRef } resize />
 * ```
 */

import { useEffect , useLayoutEffect , useRef , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDialogOpen from '../../hooks/useDialogOpen' ;
import useMergeRefs  from '../../hooks/useMergeRefs' ;

import cn from '../../themes/helpers/cn' ;

import ModalFooter  from '../modals/ModalFooter' ;
import ViewerDialog , { VIEWER_PRESENTATIONS } from '../modals/ViewerDialog' ;

import ImageAnnotator from './ImageAnnotator' ;

/**
 * What the dialog holds while it is open.
 */
const Content = ( { agree , annotatorRef , className , dialog , labels , onChange , onDirty , onSave , ...rest } ) =>
{
    const [ busy   , setBusy   ] = useState( false ) ;
    const [ failed , setFailed ] = useState( false ) ;
    const [ ready  , setReady  ] = useState( false ) ;

    const handle = useRef( null ) ;
    const ref    = useMergeRefs( handle , annotatorRef ) ;

    // Closed while the file was being written : it is not wanted any more.
    const open = useRef( false ) ;

    useEffect( () =>
    {
        open.current = true ;
        return () =>
        {
            open.current = false ;
            onDirty( false ) ;
        } ;
    }
    , [ onDirty ] ) ;

    const onAgree = async () =>
    {
        setBusy( true ) ;
        setFailed( false ) ;

        try
        {
            const result = await handle.current.save() ;

            if ( open.current )
            {
                onSave?.( result ) ;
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
            <ImageAnnotator
                autoFocus
                { ...rest }
                className = { cn( 'min-h-0 flex-1' , className ) }
                onChange  = { annotations =>
                {
                    // The first time says what it opens with, the others that something was done.
                    setReady( true ) ;
                    onDirty( ready ) ;
                    onChange?.( annotations ) ;
                } }
                ref       = { ref }
            />
            <ModalFooter
                agree          = { agree ?? labels.save ?? 'Keep this image' }
                agreeBusyLabel = { labels.saving ?? 'One moment…' }
                agreeDisabled  = { !ready }
                busy           = { busy }
                className      = "border-t border-base-300"
                disagree       = { labels.cancel ?? 'Cancel' }
                onAgree        = { onAgree }
                onDisagree     = { () => dialog.close() }
                status         = { failed ? <span className="text-error" role="alert">{ labels.failed ?? 'The image could not be written. Try again.' }</span> : null }
            />
        </>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.agree] - The words of the button that keeps the image. Defaults to the i18n `save`.
 * @param {string} [props.annotatorClassName] - Classes on the annotator.
 * @param {React.Ref} [props.annotatorRef] - The handle of the annotator, `null` while the dialog is closed.
 * @param {string} [props.className] - Classes on the dialog.
 * @param {string} [props.fullScreenBreakpoint='sm'] - For the other presentations : below this breakpoint the dialog covers the whole screen ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {string} [props.maxWidth='max-w-5xl'] - The width of the modal (`'modal'`).
 * @param {Function} [props.onClose] - Called when the dialog closes, kept or not.
 * @param {Function} [props.onSave] - `( { file , annotations , width , height } ) => void`.
 * @param {string} [props.path='components.imageAnnotator'] - i18n path of the labels.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='fullscreen'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {React.ReactNode} [props.title] - Defaults to the i18n `title`.
 * @param {string} [props.width] - The width of the panel (`'panel'`).
 * @param {Object} [props.annotatorProps] - Every other prop goes to {@link module:components/media/ImageAnnotator}.
 * @returns {React.JSX.Element}
 */
const ImageAnnotatorModal =
({
    agree ,
    annotatorClassName ,
    annotatorRef ,
    className ,
    fullScreenBreakpoint ,
    icon ,
    maxWidth ,
    onClose ,
    onSave ,
    path         = 'components.imageAnnotator' ,
    presentation = VIEWER_PRESENTATIONS.FULLSCREEN ,
    ref ,
    title ,
    width ,
    ...annotatorProps
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? {} ;

    const frame = useRef( null ) ;

    const [ dialog , setDialog ] = useState( null ) ;
    const [ dirty  , setDirty  ] = useState( false ) ;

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
            locked               = { dirty }
            maxWidth             = { maxWidth }
            onClose              = { onClose }
            presentation         = { presentation }
            ref                  = { ref }
            title                = { title ?? labels.title ?? 'Annotate the image' }
            width                = { width }
        >
            <div className="flex min-h-0 flex-1 flex-col" ref={ frame }>
                { open && <Content { ...annotatorProps } agree={ agree } annotatorRef={ annotatorRef } className={ annotatorClassName } dialog={ dialog } labels={ labels } onDirty={ setDirty } onSave={ onSave } path={ path } /> }
            </div>
        </ViewerDialog>
    ) ;
} ;

ImageAnnotatorModal.displayName = 'ImageAnnotatorModal' ;

export default ImageAnnotatorModal ;
