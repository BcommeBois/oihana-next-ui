'use client' ;

import Container from '@/display/Container' ;

import ToggleDemo   from '@/demo/checkboxes/ToggleDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Toggles showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.toggles'] - Dot notation path to the page locale.
 */
const TogglesPage = ( { path = 'app.lab.toggles' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <ToggleDemo />
        </Container>

    </ShowcasePage>
) ;

export default TogglesPage ;
