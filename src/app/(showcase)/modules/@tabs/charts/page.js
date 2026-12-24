'use client' ;

import Container           from '@/display/Container' ;
import CartesianChartsDemo from '@/demo/charts/CartesianChartsDemo' ;
import ShowcasePage        from '@/demo/ShowcasePage' ;

/**
 * Lines and bars showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.charts'] - Dot notation path to the page locale.
 */
const ChartsPage = ( { path = 'app.lab.charts' } ) =>
(
    <ShowcasePage path={ path }>
        <Container maxWidth="max-w-7xl">
            <CartesianChartsDemo />
        </Container>
    </ShowcasePage>
) ;

export default ChartsPage ;
