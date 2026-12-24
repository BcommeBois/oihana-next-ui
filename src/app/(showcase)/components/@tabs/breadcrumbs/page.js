'use client' ;

import Container       from '@/display/Container' ;
import BreadcrumbsDemo from '@/demo/menus/BreadcrumbsDemo' ;
import ShowcasePage    from '@/demo/ShowcasePage' ;

/**
 * Breadcrumbs showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.breadcrumbs'] - Dot notation path to the page locale.
 */
const BreadcrumbsShowcase = ( { path = 'app.lab.breadcrumbs' } ) =>
(
    <ShowcasePage path={ path }>
        <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <BreadcrumbsDemo />
        </Container>
    </ShowcasePage>
) ;

export default BreadcrumbsShowcase ;
