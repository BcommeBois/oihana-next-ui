'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import GesturesDemo     from '@/demo/lists/GesturesDemo' ;
import IndexRailDemo    from '@/demo/lists/IndexRailDemo' ;
import ListDemo         from '@/demo/lists/ListDemo' ;
import RecentListDemo   from '@/demo/lists/RecentListDemo' ;
import SelectionDemo    from '@/demo/lists/SelectionDemo' ;
import SortableListDemo from '@/demo/lists/SortableListDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * List showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.lists'] - Dot notation path to the page locale.
 */
const ListsPage = ( { path = 'app.lab.lists' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <ListDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.rail }</RichText></h2>
            </Container>

            <IndexRailDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.gestures }</RichText></h2>
            </Container>

            <GesturesDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.selection }</RichText></h2>
            </Container>

            <SelectionDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.sortable }</RichText></h2>
            </Container>

            <SortableListDemo />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.recent }</RichText></h2>
            </Container>

            <RecentListDemo />

        </ShowcasePage>
    ) ;
} ;

export default ListsPage ;
