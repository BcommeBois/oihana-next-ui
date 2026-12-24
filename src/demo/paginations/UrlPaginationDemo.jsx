'use client' ;

/**
 * UrlPaginationDemo — `UrlPagination` on this very page : the page lives in the
 * address bar. Two bars, each with its own parameter.
 *
 * @module demo/paginations/UrlPaginationDemo
 */

import { useSearchParams } from 'next/navigation' ;

import UrlPagination from '@/components/paginations/UrlPagination' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * The parameters this demo writes — its own, so it never fights another one.
 * @type {string}
 */
const OFFSET_PARAM = 'labOffset' ;
const SECOND_PARAM = 'labSecondOffset' ;

/**
 * How many rows there are, and how many are shown at a time.
 * @type {number}
 */
const TOTAL = 137 ;
const LIMIT = 10 ;

/**
 * Reads an offset out of the address bar.
 *
 * @param {URLSearchParams} params
 * @param {string} name
 * @returns {number}
 */
const offsetOf = ( params , name ) =>
{
    const raw = Number.parseInt( params.get( name ) ?? '0' , 10 ) ;
    return Number.isFinite( raw ) && raw > 0 ? raw : 0 ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.paginations.url'] - Dot notation path to the demo locale.
 */
const UrlPaginationDemo = ( { path = 'demo.paginations.url' } ) =>
{
    const t = useI18n( path ) ;

    const searchParams = useSearchParams() ;

    const offset = offsetOf( searchParams , OFFSET_PARAM ) ;
    const second = offsetOf( searchParams , SECOND_PARAM ) ;

    const rows = Array.from
    (
        { length : Math.min( LIMIT , Math.max( 0 , TOTAL - offset ) ) } ,
        ( _ , index ) => offset + index + 1 ,
    ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-4xl">

            <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-bold"><RichText>{ t.title }</RichText></h3>
                <p className="text-sm text-base-content/60"><RichText>{ t.text }</RichText></p>
            </div>

            <UrlPagination
                limit       = { LIMIT }
                offset      = { offset }
                offsetParam = { OFFSET_PARAM }
                scrollToTop = { false }
                total       = { TOTAL }
            />

            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                { rows.map( row =>
                    <li key={ row } className="rounded-box bg-base-100 px-3 py-2 text-center text-sm tabular-nums">
                        { row }
                    </li>
                ) }
            </ul>

            <div className="flex flex-col gap-2">
                <p className="text-sm text-base-content/60"><RichText>{ t.second }</RichText></p>
                <UrlPagination
                    compactBelow = "lg"
                    limit        = { LIMIT }
                    offset       = { second }
                    offsetParam  = { SECOND_PARAM }
                    scrollToTop  = { false }
                    showLabel    = { false }
                    total        = { TOTAL }
                />
            </div>

            <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

        </Container>
    ) ;
} ;

export default UrlPaginationDemo ;
