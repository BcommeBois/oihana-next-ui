'use client' ;

import Container from '@/display/Container' ;

import KanbanDemo   from '@/demo/kanban/KanbanDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Kanban showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.kanban'] - Dot notation path to the page locale.
 */
const KanbanPage = ( { path = 'app.lab.kanban' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-7xl">
            <KanbanDemo />
        </Container>

    </ShowcasePage>
) ;

export default KanbanPage ;
