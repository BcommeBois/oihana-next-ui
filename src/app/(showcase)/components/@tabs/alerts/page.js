'use client' ;

import Container from '@/display/Container' ;

import AlertDemo    from '@/demo/AlertDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Alerts showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.alerts'] - Dot notation path to the page locale.
 */
const AlertsPage = ( { path = 'app.lab.alerts' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <AlertDemo />
        </Container>

    </ShowcasePage>
) ;

export default AlertsPage ;
