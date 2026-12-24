'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import SkeletonDemo from '@/demo/SkeletonDemo' ;

/**
 * Skeleton showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.skeleton'] - Dot notation path to the page locale.
 */
const SkeletonPage = ( { path = 'app.lab.skeleton' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <SkeletonDemo />
        </Container>

    </ShowcasePage>
) ;

export default SkeletonPage ;
