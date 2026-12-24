'use client' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

/**
 * A page of the lab : its title, its description, and its demos.
 *
 * @module demo/ShowcasePage
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The demos.
 * @param {string} props.path - Dot notation path to the page locale, with a `title` and a `description`.
 */
const ShowcasePage = ( { children , path } ) =>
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

            { children }

        </Page>
    ) ;
} ;

ShowcasePage.displayName = 'ShowcasePage' ;

export default ShowcasePage ;
