'use client' ;

import ColorDemo    from '@/demo/colors/ColorDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Color picker showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.colors'] - Dot notation path to the page locale.
 */
const Colors = ( { path = 'app.lab.colors' } ) =>
(
    <ShowcasePage path={ path }>
        <ColorDemo />
    </ShowcasePage>
) ;

export default Colors ;
