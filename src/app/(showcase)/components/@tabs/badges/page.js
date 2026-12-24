'use client' ;

import Container from '@/display/Container' ;

import BadgeDemo      from '@/demo/BadgeDemo' ;
import CopyBadgeDemo  from '@/demo/CopyBadgeDemo' ;
import LabelBadgeDemo from '@/demo/LabelBadgeDemo' ;
import ShowcasePage   from '@/demo/ShowcasePage' ;

/**
 * Badges showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.badges'] - Dot notation path to the page locale.
 */
const BadgesPage = ( { path = 'app.lab.badges' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <BadgeDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <LabelBadgeDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <CopyBadgeDemo />
        </Container>

    </ShowcasePage>
) ;

export default BadgesPage ;
