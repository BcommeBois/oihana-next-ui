'use client' ;

import Container from '@/display/Container' ;

import AccordionDemo from '@/demo/layouts/AccordionDemo' ;

import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Accordion showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.accordion'] - Dot notation path to the page locale.
 */
const AccordionPage = ( { path = 'app.lab.accordion' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-2xl">
            <AccordionDemo />
        </Container>

    </ShowcasePage>
) ;

export default AccordionPage ;
