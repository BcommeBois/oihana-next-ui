'use client' ;

import Container from '@/display/Container' ;

import MaskDemo     from '@/demo/masks/MaskDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Masks showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.masks'] - Dot notation path to the page locale.
 */
const MasksPage = ( { path = 'app.lab.masks' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <MaskDemo />
        </Container>

    </ShowcasePage>
) ;

export default MasksPage ;
