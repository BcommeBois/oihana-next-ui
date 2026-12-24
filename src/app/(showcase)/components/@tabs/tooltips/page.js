'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import TooltipDemo  from '@/demo/tooltips/TooltipDemo' ;

/**
 * Tooltips showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.tooltips'] - Dot notation path to the page locale.
 */
const TooltipsPage = ( { path = 'app.lab.tooltips' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <TooltipDemo />
        </Container>

    </ShowcasePage>
) ;

export default TooltipsPage ;
