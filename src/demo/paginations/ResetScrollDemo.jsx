'use client' ;

/**
 * `useResetScroll` : which query parameters move the page, and which do not.
 *
 * The ignore list belongs to the shell : the drawer owns the scroll container, so
 * `preview` is declared once, in `@configs/ui/dashboard.js`, and not by this card.
 *
 * @module demo/paginations/ResetScrollDemo
 */

import { Suspense } from 'react' ;

import Link from 'next/link' ;

import { useSearchParams } from 'next/navigation' ;

import Container from '@/display/Container' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * The parameter that swaps a card in place — ignored.
 * @type {string}
 */
const PREVIEW = 'preview' ;

/**
 * The parameter that moves the reader to another page — not ignored.
 * @type {string}
 */
const PAGE = 'page' ;

/**
 * The lines that push the buttons below the fold : a reset shows nothing at the top.
 * @type {number[]}
 */
const FILLER = Array.from( { length : 24 } , ( _ , index ) => index + 1 ) ;

/**
 * Builds a href with one parameter set, the rest left alone.
 *
 * @param {URLSearchParams} searchParams - The current query string.
 * @param {string} key - The parameter to write.
 * @param {number|string} value - Its new value.
 * @returns {string} The href.
 */
const hrefWith = ( searchParams , key , value ) =>
{
    const next = new URLSearchParams( searchParams?.toString() ?? '' ) ;

    next.set( key , String( value ) ) ;

    return `?${ next.toString() }` ;
} ;

const Panel = ( { path } ) =>
{
    const t = useI18n( path ) ;

    const searchParams = useSearchParams() ;

    const preview = searchParams.get( PREVIEW ) ?? '1' ;
    const page    = searchParams.get( PAGE ) ?? '1' ;

    const button = 'btn btn-sm' ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-4xl">

            <div>
                <h3 className="text-lg font-semibold"><RichText>{ t.title }</RichText></h3>
                <p className="text-sm text-base-content/60"><RichText>{ t.text }</RichText></p>
            </div>

            <div className="flex flex-col gap-1 rounded-box bg-base-200/60 p-4 text-sm">
                { FILLER.map( line => (
                    <p className="text-base-content/40" key={ line }>{ format( t.line , line ) }</p>
                ) ) }
            </div>

            <div className="flex flex-wrap items-center gap-6">

                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">preview = { preview }</span>
                    <Link className={ button } href={ hrefWith( searchParams , PREVIEW , Number( preview ) + 1 ) } scroll={ false }>
                        { t.stays }
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">page = { page }</span>
                    <Link className={ button } href={ hrefWith( searchParams , PAGE , Number( page ) + 1 ) } scroll={ false }>
                        { t.moves }
                    </Link>
                </div>

            </div>

        </Container>
    ) ;
} ;

/**
 * `useResetScroll` demo.
 *
 * `useSearchParams` opts a statically rendered page out of prerendering unless
 * it sits under a boundary, so the panel is wrapped rather than the page.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.paginations.resetScroll'] - Dot notation path to the demo locale.
 */
const ResetScrollDemo = ( { path = 'demo.paginations.resetScroll' } ) => (
    <Suspense fallback={ null }>
        <Panel path={ path } />
    </Suspense>
) ;

export default ResetScrollDemo ;
