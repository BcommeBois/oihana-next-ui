'use client' ;

import Container from '@/display/Container' ;

import NetworkStateDemo from '@/demo/net/NetworkStateDemo' ;
import CachedQueryDemo  from '@/demo/net/CachedQueryDemo' ;
import ShowcasePage     from '@/demo/ShowcasePage' ;

/**
 * Network showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.network'] - Dot notation path to the page locale.
 */
const NetworkPage = ( { path = 'app.lab.network' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <NetworkStateDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <CachedQueryDemo />
        </Container>

    </ShowcasePage>
) ;

export default NetworkPage ;
