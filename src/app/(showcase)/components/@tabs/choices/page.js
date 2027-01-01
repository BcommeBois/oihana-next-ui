'use client' ;

import Container from '@/display/Container' ;

import ChoiceTilesDemo from '@/demo/choices/ChoiceTilesDemo' ;
import ShowcasePage    from '@/demo/ShowcasePage' ;

/**
 * Choice tiles showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.choices'] - Dot notation path to the page locale.
 */
const ChoicesPage = ( { path = 'app.lab.choices' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-6xl">
            <ChoiceTilesDemo />
        </Container>

    </ShowcasePage>
) ;

export default ChoicesPage ;
