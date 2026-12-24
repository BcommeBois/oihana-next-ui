'use client' ;

import Container      from '@/display/Container' ;
import GridChartsDemo from '@/demo/charts/GridChartsDemo' ;
import ShowcasePage   from '@/demo/ShowcasePage' ;

/**
 * Grid charts showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.grids'] - Dot notation path to the page locale.
 */
const GridsPage = ( { path = 'app.lab.grids' } ) =>
(
    <ShowcasePage path={ path }>
        <Container maxWidth="max-w-7xl">
            <GridChartsDemo />
        </Container>
    </ShowcasePage>
) ;

export default GridsPage ;
