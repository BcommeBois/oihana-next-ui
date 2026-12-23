'use client' ;

/**
 * The lab's page of the gallery of a product, in one demo.
 *
 * Its copy lives in `@locale/app/lab/mediaGallery` and the demo's in
 * `@locale/demo/media/mediaGallery`.
 *
 * @module app/(showcase)/components/@tabs/mediaGallery/page
 */

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import MediaGalleryDemo from '@/demo/media/MediaGalleryDemo' ;

/**
 * Gallery showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.mediaGallery'] - Dot notation path to the page locale.
 */
const MediaGalleryShowcase = ( { path = 'app.lab.mediaGallery' } = {} ) =>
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

            <MediaGalleryDemo />

        </Page>
    ) ;
} ;

export default MediaGalleryShowcase ;
