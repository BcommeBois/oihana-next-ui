'use client' ;

import Container from '@/display/Container' ;

import CarouselDemo from '@/demo/layouts/CarouselDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Carousel showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.carousel'] - Dot notation path to the page locale.
 */
const CarouselPage = ( { path = 'app.lab.carousel' } ) => (
    <ShowcasePage path={ path }>
        <Container maxWidth="max-w-6xl">
            <CarouselDemo />
        </Container>
    </ShowcasePage>
) ;

export default CarouselPage ;
