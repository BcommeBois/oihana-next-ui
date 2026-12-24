'use client' ;

import Container from '@/display/Container' ;

import ProgressDemo from '@/demo/progress/ProgressDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Progress showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.progress'] - Dot notation path to the page locale.
 */
const ProgressPage = ( { path = 'app.lab.progress' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <ProgressDemo />
        </Container>

    </ShowcasePage>
) ;

export default ProgressPage ;
