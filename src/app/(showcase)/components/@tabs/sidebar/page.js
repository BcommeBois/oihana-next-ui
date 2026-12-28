'use client' ;

import Container from '@/display/Container' ;

import RailSidebarDemo from '@/demo/menus/RailSidebarDemo' ;
import ShowcasePage    from '@/demo/ShowcasePage' ;

/**
 * Side menu showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.sidebar'] - Dot notation path to the page locale.
 */
const SidebarShowcase = ( { path = 'app.lab.sidebar' } ) =>
(
    <ShowcasePage path={ path }>
        <Container maxWidth="max-w-7xl">
            <RailSidebarDemo />
        </Container>
    </ShowcasePage>
) ;

export default SidebarShowcase ;
