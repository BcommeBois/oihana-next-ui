'use client' ;

import Container from '@/display/Container' ;

import SelectDemo   from '@/demo/selects/SelectDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Selects showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.selects'] - Dot notation path to the page locale.
 */
const SelectsPage = ( { path = 'app.lab.selects' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <SelectDemo />
        </Container>

    </ShowcasePage>
) ;

export default SelectsPage ;
