'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import StatBandDemo from '@/demo/stats/StatBandDemo' ;
import StatDemo     from '@/demo/StatDemo' ;

/**
 * Stats showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.stat'] - Dot notation path to the page locale.
 */
const StatPage = ( { path = 'app.lab.stat' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <StatDemo />
        </Container>

        <StatBandDemo />

    </ShowcasePage>
) ;

export default StatPage ;
