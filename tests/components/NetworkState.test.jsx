import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import NetworkState from '../../src/components/net/NetworkState' ;

import { withLocale } from '../support/locale' ;

describe( 'NetworkState i18n' , () =>
{
    const bundle =
    {
        title   : 'My App' ,
        network : { online : { label : 'Connected' } , offline : { label : 'Disconnected' } } ,
    } ;

    test( 'without a path it keeps its English defaults : the root `title` never replaces them' , () =>
    {
        const markup = renderToStaticMarkup( withLocale( bundle , <NetworkState /> ) ) ;
        expect( markup ).toContain( 'aria-label="Network online"' ) ;
        expect( markup ).toContain( 'title="Online"' ) ;
        expect( markup ).not.toContain( 'My App' ) ;
    } ) ;

    test( 'with a path it reads its labels there' , () =>
    {
        const markup = renderToStaticMarkup( withLocale( bundle , <NetworkState path="network" /> ) ) ;
        expect( markup ).toContain( 'aria-label="Connected"' ) ;
    } ) ;
} ) ;
