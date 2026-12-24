'use client' ;

import Container from '@/display/Container' ;

import AuraDemo     from '@/demo/effects/AuraDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Effects showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.effects'] - Dot notation path to the page locale.
 */
const EffectsPage = ( { path = 'app.lab.effects' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <AuraDemo />
        </Container>

    </ShowcasePage>
) ;

export default EffectsPage ;
