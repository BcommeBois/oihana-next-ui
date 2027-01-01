'use client' ;

/**
 * TextViewer — a text file in the page : a Markdown laid out, a CSV as a table,
 * a JSON in colours, anything else as it is. It fills the box it is given ; the
 * host sets the height.
 *
 * ### Which one
 *
 * The `type` decides, else the extension of `fileName` or of the address
 * ({@link module:helpers/files/textFormat}). `text/plain` is said of any text :
 * the name then tells a Markdown or a CSV. A button goes to the plain text and
 * back ; a JSON or a CSV that is not well formed is plain from the start.
 *
 * ### A file somebody sent
 *
 * Nothing in it acts on the page. The HTML of a Markdown is left out and its
 * images are links — a picture on another server would tell it who reads the
 * file. A web page shows its code.
 *
 * ### A long file
 *
 * No more than `maxBytes` is downloaded, and a table has no more than `maxRows`
 * lines : what is missing is said. The accents of a CSV saved by Excel are read,
 * whatever its encoding, and so is its separator.
 *
 * ### The keys
 *
 * With the focus on the viewer : ↑ and ↓, Page Up and Page Down, Home and End. With
 * `showTextSize`, + and − for the size, 0 for the normal one.
 *
 * ### The size and the contrast
 *
 * `showTextSize` and `showContrast` add them to the bar, for this text alone. They need
 * `themes/base.css`. Nothing is kept from one file to the next, unless there is a `displayKey`.
 *
 * @module components/documents/TextViewer
 *
 * @example
 * ```jsx
 * <TextViewer className="h-96" source="/notes.md" />
 *
 * // Behind an API, or a file just chosen
 * <TextViewer className="h-96" fileName="prices.csv" source={ { url , headers : { Authorization } } } />
 * <TextViewer className="h-96" fileName={ file.name } source={ file } type={ file.type } />
 *
 * // Its own size and contrast, kept for all the texts
 * <TextViewer className="h-96" displayKey="reading" showContrast showTextSize source="/notes.md" />
 * ```
 */

import { useEffect , useImperativeHandle , useMemo , useRef , useState } from 'react' ;

import { MdCheck , MdContentCopy , MdDownload , MdNotes , MdWrapText } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import useClipboard , { SUCCESS } from '../../hooks/useClipboard' ;
import useNumberFormat             from '../../hooks/useNumberFormat' ;

import formatFileSize                from '../../helpers/files/formatFileSize' ;
import indentJson                    from '../../helpers/files/indentJson' ;
import parseCsv                      from '../../helpers/files/parseCsv' ;
import readText , { TEXT_MAX_BYTES } from '../../helpers/files/readText' ;
import textFormat , { TEXT_FORMATS } from '../../helpers/files/textFormat' ;
import handleTextSizeKey             from '../../helpers/keyboard/handleTextSizeKey' ;
import scrollWithKey                 from '../../helpers/keyboard/scrollWithKey' ;
import forceDownload                 from '../../helpers/net/forceDownload' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

import DisplayTools                                 from '../display/DisplayTools' ;
import useBlockDisplay , { contrastProps , sizeProps } from '../display/useBlockDisplay' ;

import DocumentFrame from './DocumentFrame' ;

import CsvTable from './text/CsvTable' ;

/**
 * How many lines of a table are drawn.
 * @type {number}
 */
const MAX_ROWS = 1000 ;

/**
 * A table with more columns is a text with commas.
 * @type {number}
 */
const MAX_COLUMNS = 200 ;

const DEFAULT_NAME = 'text.txt' ;

/**
 * What draws each format, loaded with the first file that asks for it.
 * @type {Readonly<Object<string, function(): Promise<Object>>>}
 */
const RENDERERS = Object.freeze(
{
    [ TEXT_FORMATS.JSON     ] : () => import( './text/JsonText' ) ,
    [ TEXT_FORMATS.MARKDOWN ] : () => import( './text/MarkdownText' ) ,
} ) ;

/**
 * Loads what draws a format. Without it, the text is shown plain.
 *
 * @param {string} name - One of `TEXT_FORMATS`.
 * @returns {Promise<?React.ElementType>}
 */
const loadRenderer = async name =>
{
    try
    {
        return ( await RENDERERS[ name ]?.() )?.default ?? null ;
    }
    catch
    {
        return null ;
    }
} ;

/**
 * The address of a source, when it has one.
 *
 * @param {*} source
 * @returns {string|undefined}
 */
const addressOf = source =>
{
    if ( typeof source === 'string' || source instanceof URL )
    {
        return String( source ) ;
    }

    return source?.url === undefined ? undefined : String( source.url ) ;
} ;

/**
 * Whether two sources are the same file. An object written in the JSX is another
 * one at each render : what it says is compared, not itself.
 *
 * @param {*} one
 * @param {*} other
 * @returns {boolean}
 */
const isSameSource = ( one , other ) =>
{
    const address = addressOf( one ) ;

    return Object.is( one , other ) || ( address !== undefined && address === addressOf( other ) && one.credentials === other.credentials && JSON.stringify( one.headers ) === JSON.stringify( other.headers ) ) ;
} ;

/**
 * The name at the end of an address.
 *
 * @param {string} [address]
 * @returns {string|undefined}
 */
const nameOf = address => address?.split( /[?#]/ )[ 0 ].split( '/' ).pop() || undefined ;

/**
 * The whole file behind an address.
 *
 * @param {string|URL|{ url : string , credentials ?: string , headers ?: Object }} source
 * @returns {Promise<Blob>}
 */
const readBlob = async source =>
{
    const { credentials , headers } = source ;

    const response = await fetch( addressOf( source ) , { credentials , headers } ) ;

    if ( !response.ok )
    {
        throw new Error( String( response.status ) ) ;
    }

    return response.blob() ;
} ;

/**
 * One button of the bar. Declared at module level, so it keeps its focus across renders.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {boolean} [props.pressed]
 * @returns {React.JSX.Element}
 */
const TextButton = ( { label , pressed , ...rest } ) => (
    <Button
        aria-pressed    = { pressed }
        className       = { pressed ? 'btn-active' : undefined }
        shape           = "square"
        size            = "sm"
        style           = "ghost"
        title           = { label }
        tooltip         = { label }
        tooltipPosition = "bottom"
        { ...rest }
    />
) ;

/**
 * @param {Object} props
 * @param {string} [props.className] - Classes on the root. Set the height here.
 * @param {string} [props.displayKey] - Keeps the size and the contrast on the device, for every text that has this key. Add it to the `keepLocal` of the version check, or a new version forgets them.
 * @param {string} [props.fileName] - The name of the file : it tells the format when the type does not, and names the download.
 * @param {'csv'|'json'|'markdown'|'text'} [props.format] - When you know better than the type and the name.
 * @param {number} [props.maxBytes=1048576] - How much of the file is read. Past it, the beginning, plain.
 * @param {number} [props.maxRows=1000] - How many lines of a table are drawn.
 * @param {string} [props.path='components.textViewer'] - i18n path the labels are read from.
 * @param {React.Ref} [props.ref] - `{ display , scroller }` : the size of the text and what changes it, `null` without `showTextSize`, and the element that scrolls.
 * @param {boolean} [props.showContrast=false] - The button of the contrast of this text. Not there when the page is in more contrast.
 * @param {boolean} [props.showDownload=true] - The download button.
 * @param {boolean} [props.showTextSize=false] - Smaller, the size, larger, for this text.
 * @param {string|URL|Blob|{ url : string , headers ?: Object , credentials ?: string }} [props.source] - Its address, an address and the headers it wants, a `File`.
 * @param {string} [props.type] - Its MIME type.
 * @returns {React.JSX.Element}
 */
const TextViewer =
({
    className ,
    displayKey ,
    fileName ,
    format : wanted ,
    maxBytes = TEXT_MAX_BYTES ,
    maxRows = MAX_ROWS ,
    path = 'components.textViewer' ,
    ref ,
    showContrast = false ,
    showDownload = true ,
    showTextSize = false ,
    source ,
    type ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatNumber , locale } = useNumberFormat() ;

    const scroller = useRef( null ) ;

    const address = addressOf( source ) ;
    const name    = fileName ?? source?.name ?? nameOf( address ) ;
    const kind    = wanted ?? textFormat( { fileName : name , src : address , type : type ?? source?.type } ) ?? TEXT_FORMATS.TEXT ;

    // --------- The reading

    const [ file , setFile ] = useState( source ) ;

    if ( !isSameSource( file , source ) )
    {
        setFile( source ) ;
    }

    const block = useBlockDisplay( displayKey , file ) ;

    const display = showTextSize ? block : null ;

    const [ attempt , setAttempt ] = useState( 0 ) ;
    const [ result  , setResult  ] = useState( null ) ;

    useEffect( () =>
    {
        if ( !file )
        {
            return undefined ;
        }

        const controller = new AbortController() ;

        const { signal } = controller ;

        const request = { attempt , file , kind , maxBytes } ;

        Promise.all( [ readText( file , { maxBytes , signal } ) , loadRenderer( kind ) ] )
            .then( ( [ content , Renderer ] ) => ( { ...content , Renderer } ) , error => ( { error } ) )
            .then( outcome =>
            {
                if ( !signal.aborted )
                {
                    setResult( { ...outcome , request } ) ;
                }
            } ) ;

        return () => controller.abort() ;
    }
    , [ attempt , file , kind , maxBytes ] ) ;

    // The one of the file before is not shown while the next is read.
    const { request } = result ?? {} ;

    const read = request && request.attempt === attempt && request.file === file && request.kind === kind && request.maxBytes === maxBytes ? result : null ;

    const { error = null , Renderer = null , text = null , truncated = false } = read ?? {} ;

    // --------- What is laid out, `null` when only the plain text can be shown

    const laid = useMemo( () =>
    {
        if ( !text || truncated )
        {
            return null ;
        }

        if ( kind === TEXT_FORMATS.CSV )
        {
            const table = parseCsv( text , { maxRows : maxRows + 1 } ) ;

            return table.valid && table.rows.every( cells => cells.length <= MAX_COLUMNS ) ? table : null ;
        }

        if ( kind === TEXT_FORMATS.JSON )
        {
            const json = indentJson( text ) ;

            return json === null ? null : { text : json } ;
        }

        return kind === TEXT_FORMATS.MARKDOWN ? { text } : null ;
    }
    , [ kind , maxRows , text , truncated ] ) ;

    const isTable = laid !== null && kind === TEXT_FORMATS.CSV ;

    const canLay = isTable || ( laid !== null && Renderer !== null ) ;

    const [ plain , setPlain ] = useState( false ) ;
    const [ wrap  , setWrap  ] = useState( null ) ;

    const formatted = canLay && !plain ;

    // A table is wide by nature, a text is not.
    const wrapped = wrap ?? !( formatted && isTable ) ;

    // --------- The buttons

    const [ copyState , copy ] = useClipboard() ;

    const copied = copyState === SUCCESS ;

    const download = () =>
    {
        const saved = name ?? DEFAULT_NAME ;

        if ( source instanceof Blob )
        {
            forceDownload( saved , URL.createObjectURL( source ) , true ) ;
            return ;
        }

        // The whole file : what is shown may be its beginning.
        readBlob( source )
            .then( blob => forceDownload( saved , URL.createObjectURL( blob ) , true ) )
            .catch( () => !source.headers && forceDownload( saved , address ) ) ;
    } ;

    const shown = useRef( null ) ;

    useEffect( () =>
    {
        shown.current = display ;
    } ) ;

    // The same handle all along : it reads what is shown when it is asked.
    useImperativeHandle( ref , () => ( { get display() { return shown.current ; } , get scroller() { return scroller.current ; } } ) , [] ) ;

    // --------- What is missing

    let notice = null ;

    if ( truncated )
    {
        notice = format( labels.truncated ?? 'This file is long : only its beginning is shown ({0}).' , formatFileSize( maxBytes , locale ) ) ;
    }
    else if ( formatted && isTable && laid.truncated )
    {
        notice = format( labels.truncatedRows ?? 'Only the first {0} lines are shown.' , formatNumber( maxRows ) ) ;
    }

    // --------- Render

    let content = null ;

    if ( text === '' )
    {
        content = <p className="p-4 text-sm text-muted">{ labels.empty ?? 'This file is empty.' }</p> ;
    }
    else if ( formatted )
    {
        content = isTable
            ? <CsvTable lineLabel={ labels.line } rows={ laid.rows } wrap={ wrapped } />
            : <Renderer text={ laid.text } wrap={ wrapped } /> ;
    }
    else if ( text )
    {
        content = <pre className={ cn( 'p-4 font-mono text-sm' , wrapped ? 'whitespace-pre-wrap wrap-anywhere' : 'w-max min-w-full whitespace-pre' ) }>{ text }</pre> ;
    }

    if ( content && display )
    {
        content = <div { ...sizeProps( display.text ) }>{ content }</div> ;
    }

    const isContrasted = showContrast && block.isContrasted ;

    return (
        <section
            aria-label = { name ?? labels.region ?? 'Text' }
            className  = { cn(
                'relative flex min-h-0 flex-col bg-base-100' ,
                // The bar takes the corners of the frame : its background would go over them.
                '*:first:rounded-t-[inherit] *:last:rounded-b-[inherit]' ,
                className ,
            ) }
        >
            <div aria-label={ labels.toolbar ?? 'Text tools' } className="flex flex-wrap items-center gap-1 border-b border-base-300 bg-base-100 px-2 py-1" role="toolbar">
                { canLay && <TextButton icon={ MdNotes } label={ labels.plain ?? 'Plain text' } onClick={ () => setPlain( value => !value ) } pressed={ plain } tooltipAlign="start" /> }
                { !( formatted && kind === TEXT_FORMATS.MARKDOWN ) && (
                    <TextButton disabled={ !text } icon={ MdWrapText } label={ labels.wrap ?? 'Wrap the lines' } onClick={ () => setWrap( !wrapped ) } pressed={ wrapped } tooltipAlign="start" />
                ) }

                { ( showContrast || showTextSize ) && <DisplayTools display={ block } showContrast={ showContrast } showTextSize={ showTextSize } /> }

                <div className="ms-auto flex items-center gap-1">
                    <TextButton
                        disabled     = { !text }
                        icon         = { copied ? MdCheck : MdContentCopy }
                        label        = { copied ? ( labels.copied ?? 'Copied' ) : ( labels.copy ?? 'Copy' ) }
                        onClick      = { () => copy( text ) }
                        tooltipAlign = "end"
                    />
                    { showDownload && <TextButton disabled={ !source } icon={ MdDownload } label={ labels.download ?? 'Download' } onClick={ download } tooltipAlign="end" /> }
                </div>
            </div>

            { notice && <p className="border-b border-warning/40 bg-warning/15 px-3 py-1 text-sm" role="status">{ notice }</p> }

            { text === null
                ? (
                    <DocumentFrame
                        className  = "flex-1"
                        empty      = { !source }
                        emptyLabel = { labels.noFile }
                        error      = { error }
                        errorLabel = { labels.failed ?? 'This file could not be read.' }
                        loading    = { !!source }
                        onRetry    = { () => setAttempt( value => value + 1 ) }
                    />
                )
                : (
                    <section
                        { ...contrastProps( isContrasted ) }
                        aria-label = { labels.region ?? 'Text' }
                        className  = { cn( 'min-h-0 flex-1 overflow-auto focus-visible:outline-2 focus-visible:-outline-offset-2' , isContrasted && 'bg-base-100 text-base-content' ) }
                        onKeyDown  = { event => handleTextSizeKey( event , display ) || scrollWithKey( event , scroller.current ) }
                        ref        = { scroller }
                        // biome-ignore lint/a11y/noNoninteractiveTabindex: what scrolls has to be reached with the keyboard.
                        tabIndex   = { 0 }
                    >
                        { content }
                    </section>
                )
            }
        </section>
    ) ;
} ;

TextViewer.displayName = 'TextViewer' ;

export default TextViewer ;
