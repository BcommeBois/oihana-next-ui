'use client' ;

import Container from '@/display/Container' ;

import TimeDemo     from '@/demo/times/TimeDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Times showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.times'] - Dot notation path to the page locale.
 */
const TimesPage = ( { path = 'app.lab.times' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <TimeDemo />
        </Container>

    </ShowcasePage>
) ;

export default TimesPage ;
