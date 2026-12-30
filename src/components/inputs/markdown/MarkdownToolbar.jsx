'use client' ;

/**
 * The bar of a Markdown field : bold, italic, title, lists, quote, code, link, and buttons of
 * your own. It goes with any `TextArea` ; `TextAreaMarkdown` has it with `toolbar`.
 *
 * One stop for the Tab key : the arrows go from a button to the next.
 *
 * @module components/inputs/markdown/MarkdownToolbar
 *
 * @example
 * ```jsx
 * const field = useRef( null ) ;
 *
 * const step = { id : 'step' , icon : MdFormatListNumbered , label : 'Step' , onSelect : ( { insert } ) => insert( '#### Title\n' , { select : 'Title' } ) } ;
 *
 * <MarkdownToolbar field={ field } tools={ [ 'bold' , 'italic' , '|' , step ] } />
 * <TextArea ref={ field } />
 * ```
 */

import { Fragment , useRef , useState } from 'react' ;

import {
    MdCode ,
    MdFormatBold ,
    MdFormatItalic ,
    MdFormatListBulleted ,
    MdFormatListNumbered ,
    MdFormatQuote ,
    MdImage ,
    MdLink ,
    MdOutlineCheckBox ,
    MdTitle ,
} from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import useApplePlatform from '../../../hooks/useApplePlatform' ;

import insertText from '../../../helpers/inputs/insertText' ;

import cn from '../../../themes/helpers/cn' ;

import Button from '../../Button' ;

import editMarkdown , { MARKDOWN_KEYS } from './editMarkdown' ;

/**
 * Between two groups of buttons.
 * @type {string}
 */
export const SEPARATOR = '|' ;

/**
 * The tools of the bar, in order. `image` is there with `onImages` only.
 * @type {ReadonlyArray<string>}
 */
export const DEFAULT_TOOLS = Object.freeze( [ 'heading' , 'bold' , 'italic' , SEPARATOR , 'bullets' , 'numbers' , 'tasks' , SEPARATOR , 'quote' , 'code' , 'link' , 'image' ] ) ;

const TOOLS =
{
    bold    : { icon : MdFormatBold         , label : 'Bold'          } ,
    bullets : { icon : MdFormatListBulleted , label : 'List'          } ,
    code    : { icon : MdCode               , label : 'Code'          } ,
    heading : { icon : MdTitle              , label : 'Heading'       } ,
    image   : { icon : MdImage              , label : 'Image'         } ,
    italic  : { icon : MdFormatItalic       , label : 'Italic'        } ,
    link    : { icon : MdLink               , label : 'Link'          } ,
    numbers : { icon : MdFormatListNumbered , label : 'Numbered list' } ,
    quote   : { icon : MdFormatQuote        , label : 'Quote'         } ,
    tasks   : { icon : MdOutlineCheckBox    , label : 'Tasks'         } ,
} ;

const MOVES = { ArrowLeft : -1 , ArrowRight : 1 } ;

const keyOf = action => Object.keys( MARKDOWN_KEYS ).find( key => MARKDOWN_KEYS[ key ] === action ) ;

/**
 * @typedef {Object} MarkdownTool
 * @property {string} id
 * @property {React.ElementType|React.ReactElement} [icon] - Without it, the label is shown.
 * @property {string} label - The name of the button.
 * @property {( tools : { field : HTMLTextAreaElement , insert : ( text : string , options? : { select? : string|[number,number] } ) => boolean } ) => void} onSelect
 */

/**
 * @param {Object} props
 * @param {string} [props.className]
 * @param {boolean} [props.disabled=false]
 * @param {React.RefObject<?HTMLTextAreaElement>} props.field - The field it writes in.
 * @param {string} [props.fieldId] - Its `id`, for screen readers.
 * @param {boolean} [props.keys=false] - Whether the field runs Ctrl+B, Ctrl+I and Ctrl+K, as `TextAreaMarkdown` does : the names of the buttons say them.
 * @param {( files : File[] ) => void} [props.onImages] - The images chosen. Without it, no `image` button.
 * @param {string} [props.path='components.markdownToolbar'] - i18n path of the texts ; in English otherwise.
 * @param {ReadonlyArray<string|MarkdownTool>} [props.tools=DEFAULT_TOOLS] - The buttons, by name or your own, and `|` between two groups.
 */
const MarkdownToolbar = ( { className , disabled = false , field , fieldId , keys : hasKeys = false , onImages , path = 'components.markdownToolbar' , tools = DEFAULT_TOOLS } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const apple = useApplePlatform() ;

    const files = useRef( null ) ;

    const buttons = tools.filter( tool => ( typeof tool === 'object' && tool ) || ( TOOLS[ tool ] && ( tool !== 'image' || onImages ) ) || tool === SEPARATOR ) ;

    const nameOf = tool => tool.id ?? tool ;

    const names = buttons.filter( tool => tool !== SEPARATOR ).map( nameOf ) ;

    const [ last , setLast ] = useState( null ) ;

    // The one the Tab key stops at.
    const stop = names.includes( last ) ? last : names[ 0 ] ;

    const run = tool =>
    {
        if ( typeof tool === 'object' )
        {
            tool.onSelect?.( { field : field.current , insert : ( text , options ) => insertText( field.current , text , options ) } ) ;
        }
        else if ( tool === 'image' )
        {
            files.current?.click() ;
        }
        else
        {
            editMarkdown( field.current , tool , labels.placeholder ) ;
        }
    } ;

    const onKeyDown = event =>
    {
        const { altKey , ctrlKey , currentTarget , key , metaKey , target } = event ;

        // Alt and an arrow go back to the page before.
        if ( altKey || ctrlKey || metaKey )
        {
            return ;
        }

        const all = Array.from( currentTarget.querySelectorAll( 'button' ) ) ;
        const at  = all.indexOf( target ) ;

        const way  = getComputedStyle( currentTarget ).direction === 'rtl' ? -1 : 1 ;
        const next = key === 'Home' ? 0 : key === 'End' ? all.length - 1 : MOVES[ key ] ? ( at + MOVES[ key ] * way + all.length ) % all.length : -1 ;

        if ( at >= 0 && next >= 0 )
        {
            event.preventDefault() ;
            all[ next ].focus() ;
        }
    } ;

    const draw = tool =>
    {
        const name = nameOf( tool ) ;
        const own  = typeof tool === 'object' ;

        const { icon , label } = own ? tool : TOOLS[ tool ] ;

        const key   = own || !hasKeys ? undefined : keyOf( tool ) ;
        const words = own ? label : labels[ tool ] ?? label ;
        const keys  = key && ( apple ? `⌘${ key.toUpperCase() }` : `Ctrl+${ key.toUpperCase() }` ) ;

        return (
            <Button
                aria-keyshortcuts = { key && `${ apple ? 'Meta' : 'Control' }+${ key.toUpperCase() }` }
                disabled          = { disabled }
                icon              = { icon }
                key               = { name }
                onClick           = { () => run( tool ) }
                onFocus           = { () => setLast( name ) }
                shape             = { icon ? 'square' : undefined }
                size              = "sm"
                style             = "ghost"
                tabIndex          = { name === stop ? 0 : -1 }
                title             = { icon ? words : undefined }
                tooltip           = { icon ? ( keys ? `${ words } (${ keys })` : words ) : undefined }
                tooltipFloat
            >
                { icon ? null : words }
            </Button>
        ) ;
    } ;

    if ( names.length === 0 )
    {
        return null ;
    }

    return (
        <div
            aria-controls = { fieldId }
            aria-label    = { labels.label ?? 'Formatting' }
            className     = { cn( 'flex flex-wrap items-center gap-0.5' , className ) }
            onKeyDown     = { onKeyDown }
            onMouseDown   = { event => event.preventDefault() } // The field keeps the focus, and a phone its keyboard.
            role          = "toolbar"
        >
            { buttons.map( ( tool , index ) => tool === SEPARATOR
                // biome-ignore lint/suspicious/noArrayIndexKey: a separator is nothing but its place
                ? <span aria-hidden="true" className="mx-1 h-5 w-px bg-base-content/20" key={ `|${ index }` } />
                : <Fragment key={ nameOf( tool ) }>{ draw( tool ) }</Fragment>
            ) }

            { onImages && (
                <input
                    accept   = "image/*"
                    hidden
                    multiple
                    onChange = { ( { target } ) =>
                    {
                        onImages( Array.from( target.files ) ) ;
                        target.value = '' ;
                    } }
                    ref      = { files }
                    type     = "file"
                />
            ) }
        </div>
    ) ;
} ;

MarkdownToolbar.displayName = 'MarkdownToolbar' ;

export default MarkdownToolbar ;
