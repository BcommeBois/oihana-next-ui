'use client' ;

import Container    from '@/display/Container' ;
import DockDemo     from '@/demo/menus/DockDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Dock showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.dock'] - Dot notation path to the page locale.
 */
const DockShowcase = ( { path = 'app.lab.dock' } ) =>
(
    <ShowcasePage path={ path }>
        <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <DockDemo />
        </Container>
    </ShowcasePage>
) ;

export default DockShowcase ;
