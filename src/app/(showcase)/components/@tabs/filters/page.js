'use client' ;

import { Suspense } from 'react' ;

import Page             from '@/display/Page' ;
import Container        from '@/display/Container' ;
import FilterBarDemo      from '@/demo/filters/FilterBarDemo' ;
import FilterBarStateDemo from '@/demo/filters/FilterBarStateDemo' ;
import FilterParamsDemo from '@/demo/filters/FilterParamsDemo' ;
import FiltersDemo      from '@/demo/filters/FiltersDemo' ;
import ToolbarDisclosureDemo from '@/demo/filters/ToolbarDisclosureDemo' ;

/**
 * Filters showcase page.
 */
const FiltersPage = () =>
(
    <Page className="gap-8" full>
        <Container className="text-center" maxWidth="max-w-4xl">
            <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                Filters
            </h1>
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

export default FiltersPage ;
