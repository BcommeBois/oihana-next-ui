'use client' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

import DropTargetDemo   from '@/demo/media/DropTargetDemo' ;
import FileDropzoneDemo from '@/demo/media/FileDropzoneDemo' ;
import PreparationDemo  from '@/demo/media/FilePreparationDemo' ;
import UploadQueueDemo  from '@/demo/media/UploadQueueDemo' ;

/**
 * File drop zone showcase page — the FileDropzone demo, what is read of a file, then the upload queue it feeds.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.dropzone'] - Dot notation path to the page locale.
 */
const DropzoneShowcase = ( { path = 'app.lab.dropzone' } = {} ) =>
{
    const { description , title } = useI18n( path ) ?? {} ;

    return (
        <Page full className='gap-8'>

            <I18nMetas path={ path } />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    { title }
                </h1>
                <p className="text-base-content/60 mt-2 italic">
                    { description }
                </p>
            </Container>

            <FileDropzoneDemo />

            <PreparationDemo />

            <UploadQueueDemo />

            <DropTargetDemo />

        </Page>
    ) ;
} ;

export default DropzoneShowcase ;
