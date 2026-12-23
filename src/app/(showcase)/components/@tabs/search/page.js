'use client' ;

/**
 * The lab's page of the search : the palette over sources of its own.
 *
 * Its copy lives in `@locale/app/lab/search` and the demo's in
 * `@locale/demo/search/palette`.
 *
 * @module app/(showcase)/components/@tabs/search/page
 */

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import SearchPaletteDemo from '@/demo/search/SearchPaletteDemo' ;

/**
 * Search showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.search'] - Dot notation path to the page locale.
 */
const SearchShowcase = ( { path = 'app.lab.search' } = {} ) =>
{
    const { description , title } = useI18n( path ) ?? {} ;

    return (
        <Page full className='gap-8'>

            <I18nMetas path={ path } />

            <Container className="flex flex-col gap-4 text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    { title }
                </h1>

                <p className="text-base-content/70 text-lg max-w-2xl mx-auto">
                    { description }
                </p>
            </Container>

            <SearchPaletteDemo />

        </Page>
    ) ;
} ;

export default SearchShowcase ;
