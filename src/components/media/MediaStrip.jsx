'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import pluralForm from '../../core/i18n/pluralForm' ;

import mediaKind , { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;
import mediaRows , { MEDIA_FIELDS } from '../../helpers/media/mediaRows' ;

const { DIMENSIONS , DURATION , PAGES , SIZE , TYPE } = MEDIA_FIELDS ;

/**
 * What the short line says of each kind of file.
 * @type {Readonly<Object<string, string[]>>}
 */
const FACTS = Object.freeze(
{
    [ MEDIA_KINDS.AUDIO ] : [ TYPE , DURATION , SIZE ] ,
    [ MEDIA_KINDS.EMBED ] : [ DURATION ] ,
    [ MEDIA_KINDS.IMAGE ] : [ TYPE , DIMENSIONS , SIZE ] ,
    [ MEDIA_KINDS.PDF   ] : [ TYPE , PAGES , SIZE ] ,
    [ MEDIA_KINDS.VIDEO ] : [ TYPE , DURATION , SIZE ] ,
} ) ;

const DEFAULT_FACTS = Object.freeze( [ TYPE , SIZE ] ) ;

/**
 * The line has no names : a count alone would say nothing.
 * @type {Readonly<{ one : string , other : string }>}
 */
const PAGES_FORMS = Object.freeze( { one : '{0} page' , other : '{0} pages' } ) ;

const SEPARATOR = ' · ' ;

/**
 * The band under a file : its name, its caption, and a short line of facts,
 * « JPEG · 4000 × 3000 · 471 kB », « PDF · 4 pages · 1.1 MB ». Nothing when nothing is known.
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
    const facts = mediaRows( item , { fields : FACTS[ mediaKind( item ) ] ?? DEFAULT_FACTS , labels : labels.fields , locale } )
        .map( ( { key , value } ) => ( key === PAGES ? format( pluralForm( labels.pages ?? PAGES_FORMS , item.pages , { lang : locale } ) , value ) : value ) )
        .join( SEPARATOR ) ;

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
