'use client' ;

import Container from '@/display/Container' ;

import RadialProgressDemo from '@/demo/progress/RadialProgressDemo' ;
import ShowcasePage       from '@/demo/ShowcasePage' ;

/**
 * Radial progress showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.radialProgress'] - Dot notation path to the page locale.
 */
const RadialProgressPage = ( { path = 'app.lab.radialProgress' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <RadialProgressDemo />
        </Container>

    </ShowcasePage>
) ;

export default RadialProgressPage ;
