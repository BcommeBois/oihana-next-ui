'use client' ;

import { Suspense } from 'react' ;

import Divider from '@/components/Divider' ;

import PaginationDemo    from '@/demo/paginations/PaginationDemo' ;
import ResetScrollDemo   from '@/demo/paginations/ResetScrollDemo' ;
import ShallowParamDemo  from '@/demo/paginations/ShallowParamDemo' ;
import ShowcasePage      from '@/demo/ShowcasePage' ;
import UrlPaginationDemo from '@/demo/paginations/UrlPaginationDemo' ;

/**
 * Pagination showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.pagination'] - Dot notation path to the page locale.
 */
const PaginationShowcase = ( { path = 'app.lab.pagination' } ) =>
(
    <ShowcasePage path={ path }>

        <PaginationDemo />

        <Divider />

        <Suspense>
            <UrlPaginationDemo />
        </Suspense>

        <Divider />

        <ResetScrollDemo />

        <Divider />

        <ShallowParamDemo />

    </ShowcasePage>
) ;

export default PaginationShowcase ;
