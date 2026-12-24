'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import StatusDemo   from '@/demo/StatusDemo' ;

/**
 * Status showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.status'] - Dot notation path to the page locale.
 */
const StatusPage = ( { path = 'app.lab.status' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <StatusDemo />
        </Container>

    </ShowcasePage>
) ;

export default StatusPage ;
