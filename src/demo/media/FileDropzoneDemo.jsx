'use client' ;

import { useRef , useState } from 'react' ;

import Container from '@/display/Container' ;

import Button       from '@/components/Button' ;
import FileDropzone from '@/components/media/FileDropzone' ;
import filesViewer  from '@/components/media/preview/filesViewer' ;
import Modal        from '@/components/modals/Modal' ;
import TextArea     from '@/components/inputs/TextArea' ;

import useModal from '@/components/modals/hooks/useModal' ;

import useI18n          from '@/contexts/locale/useI18n' ;
import useScreenCapture from '@/hooks/useScreenCapture' ;

const MB = 1024 * 1024 ;

/**
 * What a file shows in the probe : named, not dumped.
 */
const describe = ( { file , url : _url , ...item } ) => ( { ...item , file : { name : file.name , size : file.size , type : file.type } } ) ;

/**
 * Files the zone of the documents refuses : more than it writes, one with a very long name.
 *
 * @returns {File[]}
 */
const wrongFiles = () => [ 'setup' , 'report-'.repeat( 24 ) , 'update' , 'player' , 'driver' , 'backup' , 'tool' ]
    .map( name => new File( [ 'Oihana' ] , `${ name }.exe` , { type : 'application/x-msdownload' } ) ) ;

/**
 * FileDropzone demo.
 *
 * Documents under a type, weight and count ; images under minimum dimensions,
 * shrunk ; a zone that takes what is pasted and whole folders ; a zone in a dialog
 * that takes a picture of the page ; and a zone in a form with a rule of its own. What `onChange` and
 * `onReject` last received is printed.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.dropzone'] - Dot notation path to the demo locale.
 */
const FileDropzoneDemo = ( { path = 'demo.media.dropzone' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const documentsRef = useRef( null ) ;

    const { modalRef , open } = useModal() ;

    const { supported } = useScreenCapture() ;

    const [ changed  , setChanged  ] = useState( null ) ;
    const [ rejected , setRejected ] = useState( null ) ;
    const [ sent     , setSent     ] = useState( null ) ;

    const onChange = files => setChanged( files.map( describe ) ) ;
    const onReject = rejections => setRejected( rejections.map( ( { file , message , reason } ) => ( { file : file.name , message , reason } ) ) ) ;

    // As if they had been chosen : the zone sees a real event of its field.
    const refuse = () =>
    {
        const field    = documentsRef.current?.querySelector( 'input[type="file"]' ) ;
        const transfer = new DataTransfer() ;

        for ( const file of wrongFiles() )
        {
            transfer.items.add( file ) ;
        }

        field.files = transfer.files ;
        field.dispatchEvent( new Event( 'change' , { bubbles : true } ) ) ;
    } ;

    const onSubmit = event =>
    {
        event.preventDefault() ;
        setSent( new FormData( event.currentTarget ).getAll( 'attachments' ).map( file => ( { name : file.name , size : file.size , type : file.type } ) ) ) ;
    } ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                <div className="flex min-w-0 flex-col gap-3" ref={ documentsRef }>
                    <h4 className="font-semibold">{ t.documents?.title }</h4>
                    <FileDropzone
                        accept   = ".pdf,application/pdf"
                        helper   = { t.documents?.helper }
                        label    = { t.documents?.label }
                        maxFiles = { 3 }
                        maxSize  = { 5 * MB }
                        onChange = { onChange }
                        onReject = { onReject }
                    />
                    <Button className="self-start" onClick={ refuse } size="sm" style="outline">{ t.documents?.refuse }</Button>
                </div>

                <div className="flex flex-col gap-3">
                    <h4 className="font-semibold">{ t.images?.title }</h4>
                    <FileDropzone
                        accept    = "image/*"
                        crop
                        helper    = { t.images?.helper }
                        label     = { t.images?.label }
                        minHeight = { 600 }
                        minWidth  = { 800 }
                        onChange  = { onChange }
                        onReject  = { onReject }
                        resize    = { { maxSize : 1600 } }
                    />
                </div>

            </div>

            <div className="flex max-w-2xl flex-col gap-3">
                <h4 className="font-semibold">{ t.avatar?.title }</h4>
                <p className="text-sm text-base-content/70">{ t.avatar?.note }</p>
                <FileDropzone
                    accept   = "image/*"
                    crop     = { { minHeight : 128 , minWidth : 128 , required : true , round : true } }
                    helper   = { t.avatar?.helper }
                    label    = { t.avatar?.label }
                    onChange = { onChange }
                    onReject = { onReject }
                    resize   = { { maxSize : 512 } }
                />
            </div>

            <div className="flex max-w-2xl flex-col gap-3">
                <h4 className="font-semibold">{ t.sources?.title }</h4>
                <p className="text-sm text-base-content/70">{ t.sources?.note }</p>
                <FileDropzone
                    folders
                    helper   = { t.sources?.helper }
                    label    = { t.sources?.label }
                    onChange = { onChange }
                    onReject = { onReject }
                    paste
                />
                <textarea aria-label={ t.sources?.field } className="textarea w-full" placeholder={ t.sources?.field } rows={ 2 } />
            </div>

            <div className="flex max-w-2xl flex-col gap-3">
                <h4 className="font-semibold">{ t.capture?.title }</h4>
                <p className="text-sm text-base-content/70">{ t.capture?.note }</p>
                <Button className="self-start" onClick={ open } style="outline">{ t.capture?.open }</Button>
                { !supported && <p className="text-sm">{ t.capture?.unsupported }</p> }
                <Modal agree={ t.capture?.send } ref={ modalRef } title={ t.capture?.dialog }>
                    <div className="flex flex-col gap-4">
                        <TextArea className="w-full" label={ t.capture?.message } rows={ 3 } />
                        <FileDropzone
                            accept        = "image/*"
                            annotate
                            helper        = { t.capture?.helper }
                            label         = { t.capture?.label }
                            maxFiles      = { 2 }
                            onChange      = { onChange }
                            onReject      = { onReject }
                            paste
                            preview       = { filesViewer }
                            resize        = { { maxSize : 2000 } }
                            screenCapture
                        />
                    </div>
                </Modal>
            </div>

            <form className="flex max-w-2xl flex-col gap-3" onSubmit={ onSubmit }>
                <h4 className="font-semibold">{ t.form?.title }</h4>
                <p className="text-sm text-base-content/70">{ t.form?.note }</p>
                <FileDropzone
                    helper   = { t.form?.helper }
                    label    = { t.form?.label }
                    maxSize  = { 10 * MB }
                    name     = "attachments"
                    onChange = { onChange }
                    onReject = { onReject }
                    validate = { file => !/\.(exe|msi|bat|cmd|sh)$/i.test( file.name ) || t.form?.noExe }
                />
                <div>
                    <Button color="primary" style="outline" type="submit">{ t.form?.submit }</Button>
                </div>
                { sent && (
                    <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ t.form?.sent } : { JSON.stringify( sent , null , 2 ) }</pre>
                ) }
            </form>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="flex flex-col gap-1">
                    <span className="font-mono text-sm">{ t.change }</span>
                    <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ changed ? JSON.stringify( changed , null , 2 ) : t.empty }</pre>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="font-mono text-sm">{ t.reject }</span>
                    <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ rejected ? JSON.stringify( rejected , null , 2 ) : t.empty }</pre>
                </div>
            </div>

        </Container>
    ) ;
} ;

export default FileDropzoneDemo ;
