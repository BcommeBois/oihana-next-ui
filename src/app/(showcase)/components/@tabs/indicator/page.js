'use client' ;

import Container from '@/display/Container' ;

import IndicatorDemo from '@/demo/IndicatorDemo' ;
import ShowcasePage  from '@/demo/ShowcasePage' ;

/**
 * Indicator showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.indicator'] - Dot notation path to the page locale.
 */
const IndicatorPage = ( { path = 'app.lab.indicator' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <IndicatorDemo />
        </Container>

    </ShowcasePage>
) ;

export default IndicatorPage ;
