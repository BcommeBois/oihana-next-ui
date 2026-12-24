'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import SpinnerDemo  from '@/demo/spinners/SpinnerDemo' ;

/**
 * Spinners showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.spinners'] - Dot notation path to the page locale.
 */
const SpinnersPage = ( { path = 'app.lab.spinners' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <SpinnerDemo />
        </Container>

    </ShowcasePage>
) ;

export default SpinnersPage ;
