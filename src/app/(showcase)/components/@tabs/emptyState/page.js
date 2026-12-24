'use client' ;

import Container from '@/display/Container' ;

import EmptyStateDemo from '@/demo/EmptyStateDemo' ;
import RetryStateDemo from '@/demo/RetryStateDemo' ;
import ShowcasePage   from '@/demo/ShowcasePage' ;

/**
 * Empty state showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.emptyState'] - Dot notation path to the page locale.
 */
const EmptyStatePage = ( { path = 'app.lab.emptyState' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <EmptyStateDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <RetryStateDemo />
        </Container>

    </ShowcasePage>
) ;

export default EmptyStatePage ;
