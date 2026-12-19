'use client' ;

import GesturesDemo     from '@/demo/lists/GesturesDemo' ;
import ListDemo         from '@/demo/lists/ListDemo';
import RecentListDemo   from '@/demo/lists/RecentListDemo' ;
import SelectionDemo    from '@/demo/lists/SelectionDemo' ;
import SortableListDemo from '@/demo/lists/SortableListDemo' ;
import Container from '@/display/Container';
import Page           from '@/display/Page' ;

/**
 * List showcase page.
 *
 * @param {Object} props
 */
const ModalShowcase = ({ path = 'app.test' }) =>
{
    return (
        <Page full className='gap-8'>

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    List Component
                </h1>
            </Container>

            <ListDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    Gestures
                </h1>
            </Container>

            <GesturesDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    Selection
                </h1>
            </Container>

            <SelectionDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    Sortable List Component
                </h1>
            </Container>

            <SortableListDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    Recently viewed
                </h1>
            </Container>

            <RecentListDemo />

        </Page>
    ) ;
} ;

export default ModalShowcase ;