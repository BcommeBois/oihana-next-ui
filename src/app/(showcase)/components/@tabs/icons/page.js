'use client' ;

import Container from '@/display/Container' ;

import IconTileDemo from '@/demo/icons/IconTileDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Icons showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.icons'] - Dot notation path to the page locale.
 */
const IconsPage = ( { path = 'app.lab.icons' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <IconTileDemo />
        </Container>

    </ShowcasePage>
) ;

export default IconsPage ;
