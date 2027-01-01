'use client' ;

import Container from '@/display/Container' ;

import TextSizeDemo from '@/demo/display/TextSizeDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Size of the texts showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.textSize'] - Dot notation path to the page locale.
 */
const TextSizePage = ( { path = 'app.lab.textSize' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-6xl">
            <TextSizeDemo />
        </Container>

    </ShowcasePage>
) ;

export default TextSizePage ;
