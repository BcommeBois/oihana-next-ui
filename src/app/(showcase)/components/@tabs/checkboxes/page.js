'use client' ;

import Container from '@/display/Container' ;

import CheckBoxDemo    from '@/demo/checkboxes/CheckBoxDemo' ;
import CheckMatrixDemo from '@/demo/checkboxes/CheckMatrixDemo' ;
import ShowcasePage    from '@/demo/ShowcasePage' ;

/**
 * Checkboxes showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.checkboxes'] - Dot notation path to the page locale.
 */
const CheckboxesPage = ( { path = 'app.lab.checkboxes' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <CheckBoxDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <CheckMatrixDemo />
        </Container>

    </ShowcasePage>
) ;

export default CheckboxesPage ;
