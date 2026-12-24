'use client' ;

import Container from '@/display/Container' ;

import ShowcasePage from '@/demo/ShowcasePage' ;
import ToastDemo    from '@/demo/ToastDemo' ;

/**
 * Toasts showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.toasts'] - Dot notation path to the page locale.
 */
const ToastsPage = ( { path = 'app.lab.toasts' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <ToastDemo />
        </Container>

    </ShowcasePage>
) ;

export default ToastsPage ;
