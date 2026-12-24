'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import FieldTableDemo      from '@/demo/tables/FieldTableDemo' ;
import SortableTableDemo   from '@/demo/layouts/SortableTableDemo' ;
import TableDemo           from '@/demo/layouts/TableDemo' ;
import TableSortHeaderDemo from '@/demo/layouts/TableSortHeaderDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Table showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.table'] - Dot notation path to the page locale.
 */
const TablePage = ( { path = 'app.lab.table' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <Container maxWidth="max-w-6xl">
                <FieldTableDemo />
            </Container>

            <Container maxWidth="max-w-6xl">
                <TableDemo />
            </Container>

            <Container maxWidth="max-w-6xl">
                <TableSortHeaderDemo />
            </Container>

            <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.sortable }</RichText></h2>

                <SortableTableDemo />
            </Container>

        </ShowcasePage>
    ) ;
} ;

export default TablePage ;
