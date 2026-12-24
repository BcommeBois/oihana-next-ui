'use client' ;

import Container from '@/display/Container' ;

import AvatarDemo   from '@/demo/avatars/AvatarDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Avatars showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.avatars'] - Dot notation path to the page locale.
 */
const AvatarsPage = ( { path = 'app.lab.avatars' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <AvatarDemo />
        </Container>

    </ShowcasePage>
) ;

export default AvatarsPage ;
