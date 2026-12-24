'use client' ;

import Container from '@/display/Container' ;

import InfiniteScrollDemo from '@/demo/layouts/InfiniteScrollDemo' ;
import PagedSearchDemo    from '@/demo/layouts/PagedSearchDemo' ;

import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * InfiniteScroll showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.infiniteScroll'] - Dot notation path to the page locale.
 */
const InfiniteScrollPage = ( { path = 'app.lab.infiniteScroll' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-3xl">
            <InfiniteScrollDemo />
        </Container>

        <Container maxWidth="max-w-3xl">
            <PagedSearchDemo />
        </Container>

    </ShowcasePage>
) ;

export default InfiniteScrollPage ;
