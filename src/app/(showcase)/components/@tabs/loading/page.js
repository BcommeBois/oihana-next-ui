'use client' ;

import Container from '@/display/Container' ;

import LoadingDemo  from '@/demo/LoadingDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Loading showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.loading'] - Dot notation path to the page locale.
 */
const LoadingPage = ( { path = 'app.lab.loading' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <LoadingDemo />
        </Container>

    </ShowcasePage>
) ;

export default LoadingPage ;
