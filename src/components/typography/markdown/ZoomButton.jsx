'use client' ;

import { use } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import MarkdownContext from './context' ;

/**
 * An image of a Markdown text that opens in a viewer.
 *
 * @module components/typography/markdown/ZoomButton
 *
 * @param {Object} props
 * @param {string} [props.alt]
 * @param {React.ReactNode} props.children - The image.
 * @param {string} props.src
 * @param {React.CSSProperties} [props.style]
 * @param {string} [props.title]
 */
const ZoomButton = ( { alt , children , src , style , title } ) =>
{
    const { openImage , path } = use( MarkdownContext ) ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    return (
        <button
            aria-label = { alt ? format( labels.enlarge ?? 'Enlarge: {0}' , alt ) : labels.enlargeImage ?? 'Enlarge the image' }
            className  = "inline-block max-w-full cursor-zoom-in rounded-lg align-middle"
            data-alt   = { alt }
            data-title = { title }
            data-zoom  = { src }
            onClick    = { ( { currentTarget } ) => openImage?.( currentTarget ) }
            style      = { style }
            type       = "button"
        >
            { children }
        </button>
    ) ;
} ;

ZoomButton.displayName = 'ZoomButton' ;

export default ZoomButton ;
