'use client' ;

/**
 * MediaInfo — what is known of a file, in a panel that scrolls : one row per
 * field, and none for what is not known. The one of
 * {@link module:components/media/MediaViewer}, for a page of your own too.
 *
 * @module components/media/MediaInfo
 *
 * @example
 * ```jsx
 * <MediaInfo item={ fromSchema( media ) } />
 * ```
 */

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useDateFormat   from '../../hooks/useDateFormat' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;

import mediaRows from '../../helpers/media/mediaRows' ;

import cn from '../../themes/helpers/cn' ;

import FieldTable from '../tables/FieldTable' ;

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
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - In place of the rows.
 * @param {string} [props.className]
 * @param {Array<string|Object>} [props.fields] - Those of {@link module:helpers/media/mediaRows}, in the order you want ; by default, those of the kind of file.
 * @param {?import('./MediaViewer').MediaViewerItem} props.item
 * @param {string} [props.path='components.mediaViewer'] - i18n path the labels are read from.
 * @returns {React.JSX.Element}
 */
const MediaInfo = ( { children , className , fields , item , path = 'components.mediaViewer' } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatDate } = useDateFormat() ;
    const { locale }     = useNumberFormat() ;

    const rows = children ? [] : mediaRows( item , { fields , formatDate , labels : labels.fields , locale } ) ;

    return (
        <section
            aria-label = { labels.info ?? 'Information' }
            className  = { cn( 'min-h-0 flex-1 overflow-y-auto p-3 focus-visible:outline-2 focus-visible:-outline-offset-2' , className ) }
            onKeyDown  = { onKeyDown }
            // biome-ignore lint/a11y/noNoninteractiveTabindex: a panel that scrolls has to be reached with the keyboard.
            tabIndex   = { 0 }
        >
            { children ?? ( rows.length > 0
                ? <FieldTable rows={ rows.map( row => ( { ...row , valueClassName : 'whitespace-pre-line' } ) ) } />
                : <p className="text-sm text-base-content/60">{ labels.noInfo ?? 'Nothing more is known of this file.' }</p>
            ) }
        </section>
    ) ;
} ;

MediaInfo.displayName = 'MediaInfo' ;

export default MediaInfo ;
