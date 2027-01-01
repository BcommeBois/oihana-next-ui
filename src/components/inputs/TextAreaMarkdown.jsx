'use client' ;

import { useId , useRef } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import TextArea from './TextArea' ;

import editMarkdown , { applyEdit , MARKDOWN_KEYS } from './markdown/editMarkdown' ;
import MarkdownToolbar from './markdown/MarkdownToolbar' ;
import useImageUpload , { IMAGES , isImage } from './markdown/useImageUpload' ;

import Markdown from '../typography/Markdown' ;
import Tabs     from '../tabs/Tabs' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import FieldTitle from '../labels/FieldTitle' ;
import ErrorLine  from '../media/ErrorLine' ;

import cn       from '../../themes/helpers/cn' ;

import useApplePlatform from '../../hooks/useApplePlatform' ;
import useFileDrop      from '../../hooks/useFileDrop' ;
import useMergeRefs     from '../../hooks/useMergeRefs' ;
import useValue         from '../../hooks/useValue' ;

import pastedFiles  from '../../helpers/files/pastedFiles' ;
import continueList from '../../helpers/markdown/continueList' ;

import useScaledBreakpoint from '../../themes/hooks/useScaledBreakpoint' ;

/** The editor and its preview, side by side. */
const COLUMNS =
{
    md    : 'md:grid-cols-2' ,
    lg    : 'lg:grid-cols-2' ,
    xl    : 'xl:grid-cols-2' ,
    '2xl' : '2xl:grid-cols-2' ,
} ;

/** Whether a copy has a text that is more than the names of its files : a file copied from its folder gives its name too. */
const hasText = ( clipboardData , files ) =>
{
    const names = new Set( files.map( ( { name } ) => name ) ) ;

    return clipboardData.getData( 'text/plain' ).split( /\r?\n/ ).some( line => line.trim() && !names.has( line.trim().split( '/' ).at( -1 ) ) ) ;
} ;

/** The key of an Enter that ends a composition, in Safari. */
const COMPOSED = 229 ;

/**
 * TextArea with Markdown preview.
 *
 * Supports both uncontrolled (`defaultValue`) and controlled
 * (`value` + `onChange`) modes : in controlled mode the parent value
 * drives the editor **and** the preview, so a wrapper can swap the
 * content externally (e.g. `I18nTextAreaMarkdown` switching languages).
 *
 * With `toolbar`, a bar of buttons above the field, Ctrl+B, Ctrl+I and Ctrl+K (⌘ on a Mac), and
 * Enter that goes on with a list. With `uploadImage`, an image pasted or dropped in the field is
 * sent by you, and written where the caret was.
 *
 * @param {Object} props
 * @param {boolean} [props.showPreview=true] - Show Markdown preview
 * @param {string} [props.previewPosition='right'] - 'right', 'bottom', 'tab'
 * @param {import('../typography/Markdown').default} [props.markdownProps] - Props passed to Markdown component
 * @param {string} [props.defaultValue] - Default value (uncontrolled mode)
 * @param {string} [props.value] - Controlled value
 * @param {Function} [props.onChange] - Change handler (`(string) => void`)
 * @param {string} [props.path='components.input.preview'] - i18n path the texts of the preview are read from ; in English otherwise.
 * @param {boolean|ReadonlyArray<string|import('./markdown/MarkdownToolbar').MarkdownTool>} [props.toolbar=false] - The bar, or its buttons : `[ 'bold' , '|' , { id , icon , label , onSelect } ]`.
 * @param {string} [props.toolbarPath='components.markdownToolbar'] - i18n path of the texts of the bar.
 * @param {( file : File ) => Promise<string|{ alt? : string , src : string , title? : string }>} [props.uploadImage] - Sends an image, and gives its address. Without a text of yours, the name of the file is its text. Until your promise ends, the value holds its place, an image without an address : wait for it before you save, or before you take the field away.
 * @param {( change : ( text : ?string ) => ?string ) => boolean} [props.writeElsewhere] - For a host that shows one text of several, as `I18nTextAreaMarkdown` : an image that ends while another text is shown. Call `change` with each of your texts until one gives a text, keep it, and return `true`.
 * @param {Object} props.rest - Other props passed to TextArea
 *
 * @example
 * ```jsx
 * const step = { id : 'step' , icon : MdAdd , label : 'Step' , onSelect : ( { insert } ) => insert( '#### Title\n' , { select : 'Title' } ) } ;
 *
 * <TextAreaMarkdown toolbar={ [ 'bold' , 'italic' , '|' , step , 'image' ] } uploadImage={ send } />
 * ```
 */
const TextAreaMarkdown =
({
    showPreview = true,
    previewPosition = 'right',
    markdownProps = /** @type {any} */ ({}) ,
    defaultValue ,
    value : valueFromProps ,
    onChange : onChangeFromProps ,
    path = 'components.input.preview',
    ref,
    toolbar = false ,
    toolbarPath = 'components.markdownToolbar' ,
    uploadImage ,
    writeElsewhere ,
    ...rest
}) =>
{
    const step = useScaledBreakpoint( 'md' ) ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const nothing = labels.markdown ?? '*Nothing to preview*' ;
    const title   = labels.title    ?? 'Preview' ;

    const [ value, setValue ] = useValue( defaultValue || '' , valueFromProps , onChangeFromProps ) ;

    const words = useI18n( toolbarPath , NO_LOCALE , false ) ?? NO_LOCALE ;

    const ownId = useId() ;
    const id    = rest.id ?? ownId ;

    const apple = useApplePlatform() ;

    const field  = useRef( null ) ;
    const merged = useMergeRefs( field , ref ) ;

    const locked = Boolean( rest.disabled || rest.readOnly ) ;

    const { add , failed , onCompositionEnd , onCompositionStart , onInput , onRedo } = useImageUpload( { field , sending : words.sending ?? 'Sending {0}…' , setValue , upload : uploadImage , value , writeElsewhere } ) ;

    const { dragging , dropProps , fits } = useFileDrop( { accept : IMAGES , disabled : !uploadImage || locked , onDrop : add } ) ;

    const onKeyDown = event =>
    {
        rest.onKeyDown?.( event ) ;

        const { altKey , ctrlKey , currentTarget , key , metaKey , nativeEvent , shiftKey } = event ;

        const isRedo = !altKey && ( ( ( apple ? metaKey : ctrlKey ) && shiftKey && key.toLowerCase() === 'z' ) || ( !apple && ctrlKey && !shiftKey && key.toLowerCase() === 'y' ) ) ;

        if ( isRedo && !locked && !event.defaultPrevented && onRedo() )
        {
            event.preventDefault() ;
            return ;
        }

        if ( !toolbar || locked || event.defaultPrevented || nativeEvent.isComposing || nativeEvent.keyCode === COMPOSED || altKey || shiftKey )
        {
            return ;
        }

        const action = ( apple ? metaKey && !ctrlKey : ctrlKey && !metaKey ) && MARKDOWN_KEYS[ key.toLowerCase() ] ;

        if ( action )
        {
            event.preventDefault() ;

            // The palette of the page may wait for the same key, on the document as React does.
            event.stopPropagation() ;
            nativeEvent.stopImmediatePropagation() ;

            editMarkdown( currentTarget , action , words.placeholder ) ;
        }
        else if ( key === 'Enter' && !ctrlKey && !metaKey )
        {
            const { selectionEnd : end , selectionStart : start , value : text } = currentTarget ;

            if ( applyEdit( currentTarget , continueList( { end , start , value : text } ) ) )
            {
                event.preventDefault() ;
            }
        }
    } ;

    const onPaste = event =>
    {
        rest.onPaste?.( event ) ;

        // A copy from a word processor has its picture too : the text is what is meant.
        if ( !uploadImage || locked || event.defaultPrevented || hasText( event.clipboardData , Array.from( event.clipboardData.files ) ) )
        {
            return ;
        }

        const images = pastedFiles( event.clipboardData ).files.filter( isImage ) ;

        if ( images.length > 0 )
        {
            event.preventDefault() ;
            add( images ) ;
        }
    } ;

    const editor = (
        <div { ...dropProps } className={ cn( 'flex flex-col gap-2' , dragging && fits && 'rounded-field outline-2 outline-dashed outline-offset-4 outline-primary' ) }>
            <TextArea
                { ...rest }
                header    = { ( rest.header || toolbar ) && (
                    <>
                        { rest.header }
                        { toolbar && <MarkdownToolbar
                            disabled = { locked }
                            field    = { field }
                            fieldId  = { id }
                            keys
                            onImages = { uploadImage ? add : undefined }
                            path     = { toolbarPath }
                            tools    = { Array.isArray( toolbar ) ? toolbar : undefined }
                        /> }
                    </>
                ) }
                id        = { id }
                onChange  = { setValue }
                onCompositionEnd   = { event => { rest.onCompositionEnd?.( event ) ; onCompositionEnd() ; } }
                onCompositionStart = { event => { rest.onCompositionStart?.( event ) ; onCompositionStart() ; } }
                onInput   = { event => { rest.onInput?.( event ) ; onInput( event ) ; } }
                onKeyDown = { onKeyDown }
                onPaste   = { onPaste }
                ref       = { merged }
                value     = { value }
            />
            { failed.length > 0 && <ErrorLine role="alert">{ format( words.failed ?? 'Image not added: {0}' , failed.join( ', ' ) ) }</ErrorLine> }
        </div>
    ) ;

    // Tab mode : Write | Preview
    //
    // Both panels stay mounted (DaisyUI hides the inactive one), so switching back to
    // the editor keeps its scroll position and caret — the hand-rolled version this
    // replaced unmounted the TextArea on every switch.
    if ( previewPosition === 'tab' )
    {
        return (
            <Tabs
                style            = "box"
                contentClassName = "border-base-300 p-4"
                items            = {[
                    {
                        id      : 'write' ,
                        label   : labels.write ?? 'Write' ,
                        content : editor ,
                    } ,
                    {
                        id      : 'preview' ,
                        label   : title ,
                        content : (
                            <div className="min-h-50">
                                <Markdown { ...markdownProps }>
                                    { value || nothing }
                                </Markdown>
                            </div>
                        ) ,
                    } ,
                ]}
            />
        ) ;
    }

    // Split view : Side by side or vertical
    const isHorizontal = previewPosition === 'right' ;

    return (
        <div className={ cn(
            'grid grid-cols-1 gap-4' ,
            isHorizontal && COLUMNS[ step ] ,
        )}>
            {/* Editor */}
            { editor }

            {/* Preview */}
            { showPreview && (
                <div>
                    { rest.label && (
                        <FieldTitle as="span">
                            { title }
                        </FieldTitle>
                    )}
                    <div className="border border-base-300 rounded-box p-4 min-h-50 overflow-auto">
                        <Markdown { ...markdownProps }>
                            { value || nothing }
                        </Markdown>
                    </div>
                </div>
            )}
        </div>
    ) ;
} ;

TextAreaMarkdown.displayName = 'TextAreaMarkdown' ;

export default TextAreaMarkdown ;