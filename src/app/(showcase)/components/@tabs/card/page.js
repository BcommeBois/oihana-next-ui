'use client' ;

import Container from '@/display/Container' ;

import CardDemo     from '@/demo/CardDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Card showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.card'] - Dot notation path to the page locale.
 */
const CardPage = ( { path = 'app.lab.card' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <CardDemo />
        </Container>

    </ShowcasePage>
) ;

export default CardPage ;
