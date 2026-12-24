'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import GridColumnsDemo  from '@/demo/layouts/GridColumnsDemo' ;
import GridDemo         from '@/demo/layouts/GridDemo' ;
import GridItemDemo     from '@/demo/layouts/GridItemDemo' ;
import SortableGridDemo from '@/demo/layouts/SortableGridDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Grid showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.grid'] - Dot notation path to the page locale.
 */
const GridPage = ( { path = 'app.lab.grid' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <Container maxWidth="max-w-6xl">
                <GridDemo />
            </Container>

            <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.item }</RichText></h2>

                <GridItemDemo />
            </Container>

            <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.sortable }</RichText></h2>

                <SortableGridDemo />
            </Container>

            <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.columns }</RichText></h2>

                <GridColumnsDemo />
            </Container>

        </ShowcasePage>
    ) ;
} ;

export default GridPage ;
