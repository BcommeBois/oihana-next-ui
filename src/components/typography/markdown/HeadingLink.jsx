'use client' ;

import { use , useId } from 'react' ;

import { MdCheck , MdErrorOutline , MdLink } from 'react-icons/md' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import useClipboard , { ERROR , SUCCESS } from '../../../hooks/useClipboard' ;

import cn from '../../../themes/helpers/cn' ;

import MarkdownContext from './context' ;

const ICONS = { [ ERROR ] : MdErrorOutline , [ SUCCESS ] : MdCheck } ;

/**
 * A heading with a button that copies its address. The heading is named by its text : not by the
 * button. What is said once copied is out of the heading, whose text may be read by a table of contents.
 *
 * @module components/typography/markdown/HeadingLink
 *
 * @param {Object} props
 * @param {'h1'|'h2'|'h3'|'h4'|'h5'|'h6'} props.as
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {string} props.id - The `id` of the heading.
 */
const HeadingLink = ( { as : Tag , children , className , id } ) =>
{
    const { path } = use( MarkdownContext ) ;

    const textId = useId() ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ state , copy ] = useClipboard() ;

    const Icon  = ICONS[ state ] ?? MdLink ;
    const label = labels.copyLink ?? 'Copy the link to this heading' ;

    const said = state === SUCCESS ? labels.linkCopied ?? 'Link copied' : state === ERROR ? labels.linkFailed ?? 'The copy failed' : '' ;

    return (
        <>
            <Tag aria-labelledby={ textId } className={ cn( 'group/heading' , className ) } id={ id }>
                <span id={ textId }>{ children }</span>
                <button
                    aria-label = { label }
                    className  = { cn( 'btn btn-square btn-ghost btn-xs ms-1 align-middle opacity-0 transition-opacity focus-visible:opacity-100 group-hover/heading:opacity-100 pointer-coarse:opacity-100 print:hidden' , said && 'opacity-100' ) }
                    onClick    = { () => copy( `${ location.href.split( '#' )[ 0 ] }#${ encodeURIComponent( id ) }` ) }
                    title      = { said || label }
                    type       = "button"
                >
                    <Icon aria-hidden="true" className="size-4" />
                </button>
            </Tag>
            <span className="sr-only" role="status">{ said }</span>
        </>
    ) ;
} ;

HeadingLink.displayName = 'HeadingLink' ;

export default HeadingLink ;
