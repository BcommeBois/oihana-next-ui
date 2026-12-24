'use client' ;

import { Suspense } from 'react' ;

import Container from '@/display/Container' ;

import LinkTabsDemo from '@/demo/tabs/LinkTabsDemo' ;
import ShowcasePage from '@/demo/ShowcasePage' ;
import TabsDemo     from '@/demo/tabs/TabsDemo' ;

/**
 * Tabs showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.tabs'] - Dot notation path to the page locale.
 */
const TabsShowcase = ( { path = 'app.lab.tabs' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-4xl">
            <Suspense>
                <LinkTabsDemo />
            </Suspense>
        </Container>

        <TabsDemo />

    </ShowcasePage>
) ;

export default TabsShowcase ;
