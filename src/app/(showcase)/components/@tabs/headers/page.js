'use client' ;

import PageHeaderDemo from '@/demo/headers/PageHeaderDemo' ;

import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Headers showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.headers'] - Dot notation path to the page locale.
 */
const HeadersPage = ( { path = 'app.lab.headers' } ) =>
(
    <ShowcasePage path={ path }>

        <PageHeaderDemo />

    </ShowcasePage>
) ;

export default HeadersPage ;
