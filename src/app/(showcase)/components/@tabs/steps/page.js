'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import StepDemo     from '@/demo/StepDemo' ;

/**
 * Steps showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.steps'] - Dot notation path to the page locale.
 */
const StepsPage = ( { path = 'app.lab.steps' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <StepDemo />
        </Container>

    </ShowcasePage>
) ;

export default StepsPage ;
