'use client' ;

/**
 * AudioTrimmerModal — the {@link module:components/media/AudioTrimmer} in a dialog, with
 * its two buttons : give up, or cut. On a phone it sits at the bottom of the screen.
 *
 * It opens and closes as every modal does, with `useModal`'s `modalRef`. `onTrim` gets
 * the new file with what was done, and the dialog closes ; when the sound could not be
 * cut, it stays open and says why. The extract starts afresh each time it opens.
 *
 * @module components/media/AudioTrimmerModal
 *
 * @example
 * ```jsx
 * const { modalRef , open } = useModal() ;
 *
 * <Button onClick={ open }>Cut</Button>
 *
 * <AudioTrimmerModal file={ note } onTrim={ ( { file } ) => setNote( file ) } ref={ modalRef } />
 * ```
 */

import { useEffect , useLayoutEffect , useRef , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn from '../../themes/helpers/cn' ;

import useDialogOpen from '../../hooks/useDialogOpen' ;
import useMergeRefs  from '../../hooks/useMergeRefs' ;

import ModalFooter  from '../modals/ModalFooter' ;
import ViewerDialog from '../modals/ViewerDialog' ;

import AudioTrimmer from './AudioTrimmer' ;

import trimErrors from './trimmer/trimErrors' ;

/**
 * What the dialog holds while it is open.
 */
const Content = ( { className , dialog , labels , onTrim , trimmerRef , ...rest } ) =>
{
    const [ busy   , setBusy   ] = useState( false ) ;
    const [ failed , setFailed ] = useState( null ) ;
    const [ ready  , setReady  ] = useState( false ) ;

    const handle = useRef( null ) ;
    const ref    = useMergeRefs( handle , trimmerRef ) ;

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

    const onAgree = async () =>
    {
        setBusy( true ) ;
        setFailed( null ) ;

        try
        {
            const result = await handle.current.trim() ;

            if ( open.current )
            {
                onTrim?.( result ) ;
                dialog.close() ;
            }
        }
        catch ( { reason } )
        {
            setFailed( reason ) ;
        }

        setBusy( false ) ;
    } ;

    return (
        <>
            <AudioTrimmer
                { ...rest }
                className = { cn( 'min-h-32 flex-1 justify-start overflow-y-auto' , className ) }
                onChange  = { value =>
                {
                    setReady( true ) ;
                    rest.onChange?.( value ) ;
                } }
                ref       = { ref }
            />
            <ModalFooter
                agree          = { labels.trim ?? 'Cut' }
                agreeBusyLabel = { labels.trimming ?? 'Cutting…' }
                agreeDisabled  = { !ready }
                busy           = { busy }
                className      = "border-t border-base-300"
                disagree       = { labels.cancel ?? 'Cancel' }
                onAgree        = { onAgree }
                onDisagree     = { () => dialog.close() }
                status         = { failed ? <span className="text-error" role="alert">{ labels.errors?.[ failed ] ?? trimErrors[ failed ] }</span> : null }
            />
        </>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes on the dialog.
 * @param {string} [props.fullScreenBreakpoint='sm'] - Below this breakpoint the modal sits at the bottom of the screen, and a panel covers it ; `null` never.
 * @param {React.ReactNode} [props.icon] - The icon of the title.
 * @param {string} [props.maxWidth='max-w-2xl'] - The width of the modal (`'modal'`).
 * @param {Function} [props.onClose] - Called when the dialog closes, cut or not.
 * @param {Function} [props.onTrim] - `( { file , start , end , duration , peaks } ) => void`.
 * @param {string} [props.path='components.audioTrimmer'] - i18n path of the labels.
 * @param {'modal'|'panel'|'fullscreen'} [props.presentation='modal'] - How the dialog is shown.
 * @param {React.Ref} [props.ref] - The dialog — `modalRef` from `useModal`.
 * @param {React.ReactNode} [props.title] - Defaults to the i18n `title`.
 * @param {string} [props.trimmerClassName] - Classes on the trimmer.
 * @param {React.Ref} [props.trimmerRef] - The handle of the trimmer, `null` while the dialog is closed.
 * @param {string} [props.width] - The width of the panel (`'panel'`).
 * @param {Object} [props.trimmerProps] - Every other prop goes to {@link module:components/media/AudioTrimmer}.
 * @returns {React.JSX.Element}
 */
const AudioTrimmerModal =
({
    className ,
    fullScreenBreakpoint ,
    icon ,
    maxWidth = 'max-w-2xl' ,
    onClose ,
    onTrim ,
    path     = 'components.audioTrimmer' ,
    presentation ,
    ref ,
    title ,
    trimmerClassName ,
    trimmerRef ,
    width ,
    ...trimmerProps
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
            sheet
            title                = { title ?? labels.title ?? 'Cut the sound' }
            width                = { width }
        >
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden" ref={ frame }>
                { open && <Content { ...trimmerProps } className={ trimmerClassName } dialog={ dialog } labels={ labels } onTrim={ onTrim } path={ path } trimmerRef={ trimmerRef } /> }
            </div>
        </ViewerDialog>
    ) ;
} ;

AudioTrimmerModal.displayName = 'AudioTrimmerModal' ;

export default AudioTrimmerModal ;
