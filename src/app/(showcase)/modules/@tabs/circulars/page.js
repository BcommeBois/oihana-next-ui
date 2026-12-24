'use client' ;

import Container          from '@/display/Container' ;
import CircularChartsDemo from '@/demo/charts/CircularChartsDemo' ;
import ShowcasePage       from '@/demo/ShowcasePage' ;

/**
 * Circular charts showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.circulars'] - Dot notation path to the page locale.
 */
const CircularsPage = ( { path = 'app.lab.circulars' } ) =>
(
    <ShowcasePage path={ path }>
        <Container maxWidth="max-w-7xl">
            <CircularChartsDemo />
        </Container>
    </ShowcasePage>
) ;

export default CircularsPage ;
