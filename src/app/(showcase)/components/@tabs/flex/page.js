'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import FlexDemo         from '@/demo/layouts/FlexDemo' ;
import SortableFlexDemo from '@/demo/layouts/SortableFlexDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Flex showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.flex'] - Dot notation path to the page locale.
 */
const FlexPage = ( { path = 'app.lab.flex' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <Container maxWidth="max-w-6xl">
                <FlexDemo />
            </Container>

            <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">
                <h2 className="text-3xl font-bold"><RichText>{ t.sortable }</RichText></h2>

                <SortableFlexDemo />
            </Container>

        </ShowcasePage>
    ) ;
} ;

export default FlexPage ;
