'use client' ;

import Container from '@/display/Container' ;

import RadioDemo       from '@/demo/radios/RadioDemo' ;
import RadioFilterDemo from '@/demo/radios/RadioFilterDemo' ;
import ShowcasePage    from '@/demo/ShowcasePage' ;

/**
 * Radios showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.radios'] - Dot notation path to the page locale.
 */
const RadiosPage = ( { path = 'app.lab.radios' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <RadioDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <RadioFilterDemo />
        </Container>

    </ShowcasePage>
) ;

export default RadiosPage ;
