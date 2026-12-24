'use client' ;

import Container from '@/display/Container' ;

import CollapseDemo    from '@/demo/layouts/CollapseDemo' ;
import StoredValueDemo from '@/demo/layouts/StoredValueDemo' ;

import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Collapse showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.collapse'] - Dot notation path to the page locale.
 */
const CollapsePage = ( { path = 'app.lab.collapse' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-6xl">
            <CollapseDemo />
        </Container>

        <StoredValueDemo />

    </ShowcasePage>
) ;

export default CollapsePage ;
