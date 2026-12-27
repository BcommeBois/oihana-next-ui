'use client' ;

import { Suspense } from 'react' ;

import Container from '@/display/Container' ;

import CookieDemo          from '@/demo/layouts/CookieDemo' ;
import DisplayDropdownDemo from '@/demo/layouts/DisplayDropdownDemo' ;
import FormZoneDemo        from '@/demo/layouts/FormZoneDemo' ;
import ItemsLayoutDemo     from '@/demo/layouts/ItemsLayoutDemo' ;
import LayoutDemo          from '@/demo/layouts/LayoutDemo' ;
import LinkCardNarrowDemo  from '@/demo/layouts/LinkCardNarrowDemo' ;
import NavbarDemo          from '@/demo/layouts/NavbarDemo' ;
import ScrollDemo          from '@/demo/layouts/ScrollDemo' ;

import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Layout showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.layout'] - Dot notation path to the page locale.
 */
const LayoutPage = ( { path = 'app.lab.layout' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-6xl">
            <LayoutDemo />
        </Container>

        <FormZoneDemo />

        <ScrollDemo />

        <ItemsLayoutDemo />

        <LinkCardNarrowDemo />

        <Suspense>
            <DisplayDropdownDemo />
        </Suspense>

        <CookieDemo />

        <NavbarDemo />

    </ShowcasePage>
) ;

export default LayoutPage ;
