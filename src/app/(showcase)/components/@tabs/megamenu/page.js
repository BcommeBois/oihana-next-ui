'use client' ;

import MegamenuDemo from '@/demo/menus/MegamenuDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Megamenu showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.megamenu'] - Dot notation path to the page locale.
 */
const MegamenuShowcase = ( { path = 'app.lab.megamenu' } ) =>
(
    <ShowcasePage path={ path }>
        <MegamenuDemo />
    </ShowcasePage>
) ;

export default MegamenuShowcase ;
