'use client' ;

import Container from '@/display/Container' ;

import RangeDemo    from '@/demo/ranges/RangeDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Ranges showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.ranges'] - Dot notation path to the page locale.
 */
const RangesPage = ( { path = 'app.lab.ranges' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <RangeDemo />
        </Container>

    </ShowcasePage>
) ;

export default RangesPage ;
