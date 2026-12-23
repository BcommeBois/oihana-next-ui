'use client' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import mediaKind , { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;
import mediaRows , { MEDIA_FIELDS } from '../../helpers/media/mediaRows' ;

const { DIMENSIONS , DURATION , SIZE , TYPE } = MEDIA_FIELDS ;

/**
 * What the short line says of each kind of file.
 * @type {Readonly<Object<string, string[]>>}
 */
const FACTS = Object.freeze(
{
    [ MEDIA_KINDS.AUDIO ] : [ TYPE , DURATION , SIZE ] ,
    [ MEDIA_KINDS.EMBED ] : [ DURATION ] ,
    [ MEDIA_KINDS.IMAGE ] : [ TYPE , DIMENSIONS , SIZE ] ,
    [ MEDIA_KINDS.VIDEO ] : [ TYPE , DURATION , SIZE ] ,
} ) ;

const DEFAULT_FACTS = Object.freeze( [ TYPE , SIZE ] ) ;

const SEPARATOR = ' · ' ;

/**
 * The band under a file : its name, its caption, and a short line of facts,
 * « JPEG · 4000 × 3000 · 471 kB ». Nothing when nothing is known.
 *
 * @module components/media/MediaStrip
 *
 * @param {Object} props
 * @param {?import('./MediaViewer').MediaViewerItem} props.item
 * @param {string} [props.path='components.mediaViewer'] - i18n path the labels are read from.
 * @param {boolean} [props.title=true] - Say the name : not where a title already does.
 * @returns {?React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaStrip item={ file } />
 * ```
 */
const MediaStrip = ( { item , path = 'components.mediaViewer' , title = true } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { locale } = useNumberFormat() ;

    const name  = title ? item?.title : null ;
    const facts = mediaRows( item , { fields : FACTS[ mediaKind( item ) ] ?? DEFAULT_FACTS , labels : labels.fields , locale } ).map( ( { value } ) => value ).join( SEPARATOR ) ;

    if ( !name && !facts && !item?.caption )
    {
        return null ;
    }

    return (
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 border-t border-base-300 bg-base-100 px-3 py-2 text-sm">
            { ( name || item.caption ) && (
                <div className="min-w-0 flex-1 basis-60 wrap-anywhere">
                    { name && <p className="font-medium">{ name }</p> }
                    { item.caption && <div className="text-base-content/80">{ item.caption }</div> }
                </div>
            ) }
            { facts && <p className="tabular-nums text-base-content/60">{ facts }</p> }
        </div>
    ) ;
} ;

MediaStrip.displayName = 'MediaStrip' ;

export default MediaStrip ;
