'use client' ;

import { Suspense } from 'react' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import Page             from '@/display/Page' ;
import Container        from '@/display/Container' ;
import FilterBarDemo      from '@/demo/filters/FilterBarDemo' ;
import FilterBarStateDemo from '@/demo/filters/FilterBarStateDemo' ;
import FilterParamsDemo from '@/demo/filters/FilterParamsDemo' ;
import FiltersDemo      from '@/demo/filters/FiltersDemo' ;
import ToolbarDisclosureDemo from '@/demo/filters/ToolbarDisclosureDemo' ;

/**
 * Filters showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.filters'] - Dot notation path to the page locale.
 */
const FiltersPage = ( { path = 'app.lab.filters' } ) =>
{
    const { description , title } = useI18n( path ) ;

    return (
        <Page className="gap-8" full>

            <I18nMetas path={ path } />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    { title }
                </h1>
                <p className="text-base-content/60 mt-2 italic">
                    { description }
                </p>
            </Container>

            <Container maxWidth="max-w-3xl">
                <Suspense>
                    <FilterBarDemo />
                </Suspense>
            </Container>

            <Container maxWidth="max-w-3xl">
                <FilterBarStateDemo />
            </Container>

            <Container maxWidth="max-w-3xl">
                <FiltersDemo />
            </Container>

            <Container maxWidth="max-w-3xl">
                <Suspense>
                    <ToolbarDisclosureDemo />
                </Suspense>
            </Container>

            <Container maxWidth="max-w-3xl">
                <Suspense>
                    <FilterParamsDemo />
                </Suspense>
            </Container>
        </Page>
    ) ;
} ;

export default FiltersPage ;
