'use client' ;

import FabDemo      from '@/demo/menus/FabDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * FAB / Speed Dial showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.fab'] - Dot notation path to the page locale.
 */
const FabShowcase = ( { path = 'app.lab.fab' } ) =>
(
    <ShowcasePage path={ path }>
        <FabDemo />
    </ShowcasePage>
) ;

export default FabShowcase ;
