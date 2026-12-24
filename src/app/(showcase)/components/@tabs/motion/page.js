'use client' ;

import Container from '@/display/Container' ;

import AnimationDemo     from '@/demo/motions/AnimationDemo' ;
import ReducedMotionDemo from '@/demo/motions/ReducedMotionDemo' ;
import ShowcasePage      from '@/demo/ShowcasePage' ;

/**
 * Motion showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.motion'] - Dot notation path to the page locale.
 */
const MotionPage = ( { path = 'app.lab.motion' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <AnimationDemo />
        </Container>

        <Container maxWidth="max-w-7xl">
            <ReducedMotionDemo />
        </Container>

    </ShowcasePage>
) ;

export default MotionPage ;
