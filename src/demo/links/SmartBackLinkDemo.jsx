'use client' ;

/**
 * `BackLink smart`, `useOriginUrl` and the trail of pages that feeds them.
 *
 * @module demo/links/SmartBackLinkDemo
 */

import Link from 'next/link' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import BackLink          from '@/components/links/BackLink' ;
import useOriginUrl      from '@/contexts/previousPath/useOriginUrl' ;
import usePreviousPath   from '@/contexts/previousPath/usePreviousPath' ;
import resolveSmartHref  from '@/helpers/routes/resolveSmartHref' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * The page a smart link is declared to go back to.
 * @type {string}
 */
const HOME = '/components/headers' ;

/**
 * Where to go, so there is something to come back from.
 * @type {Array<{ href : string , id : string }>}
 */
const EXITS =
[
    { href : `${ HOME }?offset=40&sort=name` , id : 'headersThree' } ,
    { href : `${ HOME }?offset=0&sort=date`  , id : 'headersOne' } ,
    { href : '/components/tabs' , id : 'tabs' } ,
] ;

/**
 * The section this page is one record of — the scope `useOriginUrl` is read
 * against.
 * @type {string}
 */
const SECTION = '/components' ;

/**
 * Pages outside the section — the origins to come from.
 * @type {Array<{ href : string , id : string }>}
 */
const ORIGINS =
[
    { href : '/modules/kanban?view=compact' , id : 'kanban' } ,
    { href : '/modules/charts' , id : 'charts' } ,
] ;

/**
 * Sibling records of the same section — skipped by the origin.
 * @type {Array<{ href : string , id : string }>}
 */
const SIBLINGS =
[
    { href : '/components/tabs'    , id : 'tabs' } ,
    { href : '/components/headers' , id : 'headers' } ,
] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.links.smartBack'] - Dot notation path to the demo locale.
 */
const SmartBackLinkDemo = ( { path = 'demo.links.smartBack' } ) =>
{
    const t = useI18n( path ) ;

    const { previousUrl , trail } = usePreviousPath() ;

    const originUrl = useOriginUrl( SECTION ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <h2 className="card-title block text-2xl"><RichText>{ t.title }</RichText></h2>

                <p className="text-sm text-base-content/60"><RichText>{ t.text }</RichText></p>

                <div className="flex flex-col gap-1">
                    <p className="text-xs uppercase tracking-wide text-base-content/50">{ t.previous }</p>
                    <code className="text-sm">{ previousUrl ?? t.direct }</code>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-xs uppercase tracking-wide text-base-content/50">{ t.exits }</p>
                    <div className="flex flex-wrap gap-3">
                        { EXITS.map( exit =>
                            <Link key={ exit.href } className="btn btn-sm btn-outline" href={ exit.href }>
                                { t.pages[ exit.id ] }
                            </Link>
                        ) }
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-mono text-base-content/50">{ `<BackLink smart href="${ HOME }" />` }</p>
                        <BackLink smart href={ HOME } label={ t.back } />
                        <code className="text-xs text-base-content/60">{ resolveSmartHref( previousUrl , HOME ) }</code>
                    </div>

                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-mono text-base-content/50">{ `<BackLink href="${ HOME }" />` }</p>
                        <BackLink href={ HOME } label={ t.back } />
                        <code className="text-xs text-base-content/60">{ HOME }</code>
                    </div>

                </div>

                <div className="divider my-0" />

                <h3 className="text-lg font-semibold"><RichText>{ t.origin.title }</RichText></h3>

                <p className="text-sm text-base-content/60"><RichText>{ t.origin.text }</RichText></p>

                <div className="flex flex-col gap-2">
                    <p className="text-xs uppercase tracking-wide text-base-content/50">{ t.origin.from }</p>
                    <div className="flex flex-wrap gap-3">
                        { ORIGINS.map( origin =>
                            <Link key={ origin.href } className="btn btn-sm btn-outline" href={ origin.href }>
                                { t.pages[ origin.id ] }
                            </Link>
                        ) }
                    </div>
                    <p className="text-xs uppercase tracking-wide text-base-content/50">{ t.origin.siblings }</p>
                    <div className="flex flex-wrap gap-3">
                        { SIBLINGS.map( sibling =>
                            <Link key={ sibling.href } className="btn btn-sm btn-outline" href={ sibling.href }>
                                { t.pages[ sibling.id ] }
                            </Link>
                        ) }
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <p className="text-xs uppercase tracking-wide text-base-content/50">{ format( t.origin.trail , trail.length ) }</p>
                    <code className="text-sm break-words">{ trail.length > 0 ? trail.join( '  →  ' ) : '—' }</code>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-xs font-mono text-base-content/50">{ `useOriginUrl( '${ SECTION }' )` }</p>
                    <code className="text-xs text-base-content/60">{ originUrl ?? 'null' }</code>
                    { originUrl
                        ? <BackLink href={ originUrl } label={ t.origin.back } />
                        : <p className="text-sm text-base-content/50">{ t.origin.none }</p>
                    }
                </div>

            </div>
        </div>
    ) ;
} ;

export default SmartBackLinkDemo ;
