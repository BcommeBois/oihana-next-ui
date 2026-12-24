'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import MasonryDemo         from '@/demo/layouts/MasonryDemo' ;
import SortableMasonryDemo from '@/demo/layouts/SortableMasonryDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Masonry showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.masonry'] - Dot notation path to the page locale.
 */
const MasonryPage = ( { path = 'app.lab.masonry' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <Container maxWidth="max-w-6xl">
                <MasonryDemo />
            </Container>

            <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.sortable }</RichText></h2>

                <SortableMasonryDemo />
            </Container>

        </ShowcasePage>
    ) ;
} ;

export default MasonryPage ;
