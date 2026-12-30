'use client' ;

import { use } from 'react' ;

import { MdInfoOutline , MdLightbulbOutline , MdOutlineFeedback , MdOutlineReport , MdWarningAmber } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import cn from '../../../themes/helpers/cn' ;

import MarkdownContext from './context' ;

/** The colour is for the edge and the icon : the text stays the one of the page. */
const ALERTS =
{
    caution   : { border : 'border-s-error'   , Icon : MdOutlineReport    , label : 'Caution'   , text : 'text-error'   } ,
    important : { border : 'border-s-primary' , Icon : MdOutlineFeedback  , label : 'Important' , text : 'text-primary' } ,
    note      : { border : 'border-s-info'    , Icon : MdInfoOutline      , label : 'Note'      , text : 'text-info'    } ,
    tip       : { border : 'border-s-success' , Icon : MdLightbulbOutline , label : 'Tip'       , text : 'text-success' } ,
    warning   : { border : 'border-s-warning' , Icon : MdWarningAmber     , label : 'Warning'   , text : 'text-warning' } ,
} ;

/**
 * An alert of a Markdown text (`> [!NOTE]`) : an icon, a title, and what it says.
 *
 * @module components/typography/markdown/MarkdownAlert
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children]
 * @param {string} [props.className]
 * @param {string} [props.title] - The one of the type by default, read in the locale (`alerts`).
 * @param {'note'|'tip'|'important'|'warning'|'caution'} props.type
 */
const MarkdownAlert = ( { children , className , title , type , ...rest } ) =>
{
    const { path } = use( MarkdownContext ) ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const known = Object.hasOwn( ALERTS , type ) ? type : 'note' ;

    const { border , Icon , label , text } = ALERTS[ known ] ;

    return (
        <div { ...rest } className={ cn( 'rounded-lg border-s-4 bg-base-200 px-4 py-3 [&>:last-child]:mb-0' , border , className ) }>
            <p className="flex items-start gap-2 font-semibold">
                <Icon aria-hidden="true" className={ cn( 'h-lh w-5 shrink-0' , text ) } />
                <span className="min-w-0 wrap-break-word">{ title || ( labels.alerts?.[ known ] ?? label ) }</span>
            </p>
            <div className="[&>:first-child]:mt-1 [&>:last-child]:mb-0">
                { children }
            </div>
        </div>
    ) ;
} ;

MarkdownAlert.displayName = 'MarkdownAlert' ;

export default MarkdownAlert ;
