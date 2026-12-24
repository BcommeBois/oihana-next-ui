'use client' ;

import Container from '@/display/Container' ;

import PickersDemo  from '@/demo/pickers/PickersDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Pickers showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.pickers'] - Dot notation path to the page locale.
 */
const PickersPage = ( { path = 'app.lab.pickers' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-3xl">
            <PickersDemo />
        </Container>

    </ShowcasePage>
) ;

export default PickersPage ;
