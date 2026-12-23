'use client' ;

import cn from '../../themes/helpers/cn' ;

/**
 * The keys that move a page : here they move the panel, not the file beside it.
 * @type {ReadonlyArray<string>}
 */
const SCROLL_KEYS = Object.freeze( [ ' ' , 'ArrowDown' , 'ArrowUp' , 'End' , 'Home' , 'PageDown' , 'PageUp' ] ) ;

const onKeyDown = event =>
{
    if ( SCROLL_KEYS.includes( event.key ) )
    {
        event.stopPropagation() ;
    }
} ;

/**
 * The part beside a file that scrolls, with a finger or the keyboard :
 * {@link module:components/media/MediaInfo}, {@link module:components/media/MediaShortcuts}.
 *
 * @module components/media/MediaPanel
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {string} props.label - Its accessible name.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaPanel label="Comments">…</MediaPanel>
 * ```
 */
const MediaPanel = ( { children , className , label } ) => (
    <section
        aria-label = { label }
        className  = { cn( 'min-h-0 flex-1 overflow-y-auto p-3 focus-visible:outline-2 focus-visible:-outline-offset-2' , className ) }
        onKeyDown  = { onKeyDown }
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a panel that scrolls has to be reached with the keyboard.
        tabIndex   = { 0 }
    >
        { children }
    </section>
) ;

MediaPanel.displayName = 'MediaPanel' ;

export default MediaPanel ;
