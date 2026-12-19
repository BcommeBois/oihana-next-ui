'use client' ;

import Page      from '@/display/Page' ;
import Container from '@/display/Container' ;

import GridColumnsDemo from '@/demo/layouts/GridColumnsDemo' ;
import GridDemo        from '@/demo/layouts/GridDemo' ;
import GridItemDemo    from '@/demo/layouts/GridItemDemo' ;

import SortableGridDemo from '@/demo/layouts/SortableGridDemo' ;

/**
 * Grid showcase page.
 */
const GridPage = () =>
(
    <Page className="gap-8" full>
        {/* Header */}
        <Container className="text-center" maxWidth="max-w-4xl">
            <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                Grid Components
            </h1>
        </Container>

        <Container maxWidth="max-w-6xl">
            <GridDemo />
        </Container>

        <Container className="text-center" maxWidth="max-w-4xl">
            <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                Grid Item Component
            </h1>
        </Container>

        <Container maxWidth="max-w-6xl">
            <GridItemDemo />
        </Container>

        <Container className="text-center" maxWidth="max-w-4xl">
            <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                Sortable Grid Component
            </h1>
        </Container>

        <Container maxWidth="max-w-6xl">
            <SortableGridDemo />
        </Container>

        <Container className="text-center" maxWidth="max-w-4xl">
            <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                Grid Columns Hook
            </h1>
        </Container>

        <Container maxWidth="max-w-6xl">
            <GridColumnsDemo />
        </Container>
    </Page>
) ;

export default GridPage ;