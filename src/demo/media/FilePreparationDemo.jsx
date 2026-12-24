'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Button       from '@/components/Button' ;
import Divider      from '@/components/Divider' ;
import FileDropzone from '@/components/media/FileDropzone' ;
import filesViewer  from '@/components/media/preview/filesViewer' ;

import readMediaInfo from '@/helpers/media/readMediaInfo' ;
import readPdfInfo   from '@/helpers/pdf/readPdfInfo' ;
import toVttFile     from '@/helpers/players/toVttFile' ;

import useI18n from '@/contexts/locale/useI18n' ;

const NO_FILES = [] ;

const SAMPLES = Object.freeze( [ '/videos/bunny.mp4' , '/sounds/bunny.m4a' , '/documents/sample.pdf' , '/documents/notes.md' , '/documents/sample.zip' ] ) ;

const CAPTIONS = '/documents/captions.srt' ;

/**
 * A file of the lab, as if it had been chosen.
 *
 * @param {string} address
 * @returns {Promise<File>}
 */
const fetchFile = async address =>
{
    const blob = await ( await fetch( address ) ).blob() ;

    return new File( [ blob ] , address.split( '/' ).pop() , { type : blob.type } ) ;
} ;

const prepare = ( file , options ) => readMediaInfo( file , { ...options , pdf : readPdfInfo } ) ;

/**
 * What is known of a file before it is sent, and what a captions file becomes.
 *
 * The examples of the lab go through the same reading as a file dropped.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.filePreparation'] - Dot notation path to the demo locale.
 */
const FilePreparationDemo = ( { path = 'demo.media.filePreparation' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { captions = {} , files : words = {} } = t ;

    const [ files   , setFiles   ] = useState( NO_FILES ) ;
    const [ busy    , setBusy    ] = useState( false ) ;
    const [ written , setWritten ] = useState( null ) ;

    const takeSamples = async () =>
    {
        setBusy( true ) ;

        const added = [] ;

        for ( const address of SAMPLES )
        {
            const file = await fetchFile( address ) ;
            const info = await prepare( file ) ;

            added.push( { file , id : `${ address }-${ Date.now() }` , info , url : info.poster && URL.createObjectURL( info.poster ) } ) ;
        }

        setFiles( list => [ ...list , ...added ] ) ;
        setBusy( false ) ;
    } ;

    const convert = async file =>
    {
        const result = await toVttFile( file ) ;

        setWritten( result ? `${ result.name }\n\n${ await result.text() }` : format( captions.none ?? '{0}' , file.name ) ) ;
    } ;

    const found = files.map( ( { file , info : { peaks , poster , ...info } = {} } ) => (
    {
        file : file.name ,
        ...info ,
        ...peaks && { peaks : format( words.peaks ?? '{0}' , peaks.length ) } ,
        ...poster && { poster : { name : poster.name , size : poster.size , type : poster.type } } ,
    } ) ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h4 className="font-semibold">{ t.title }</h4>

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                <div className="flex min-w-0 flex-col gap-3">
                    <FileDropzone
                        helper   = { words.helper }
                        label    = { words.label }
                        onChange = { setFiles }
                        prepare  = { prepare }
                        preview  = { filesViewer }
                        trim
                        value    = { files }
                    />
                    <div className="flex flex-wrap gap-2">
                        <Button color="primary" loading={ busy } onClick={ takeSamples } style="outline">{ words.samples }</Button>
                        <Button disabled={ files.length === 0 } onClick={ () => setFiles( NO_FILES ) } style="ghost">{ words.clear }</Button>
                    </div>
                </div>

                <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-mono text-sm">{ words.found }</span>
                    <pre className="max-h-96 overflow-auto rounded-box bg-base-100 p-3 text-xs">{ found.length > 0 ? JSON.stringify( found , null , 2 ) : words.empty }</pre>
                </div>

            </div>

            <Divider />

            <h4 className="font-semibold">{ captions.title }</h4>

            <p className="text-sm text-base-content/70">{ captions.intro }</p>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                <div className="flex min-w-0 flex-col gap-3">
                    <FileDropzone
                        accept   = ".srt,.vtt"
                        helper   = { captions.helper }
                        label    = { captions.label }
                        onChange = { ( [ { file } ] ) => convert( file ) }
                        showList = { false }
                        value    = { NO_FILES }
                    />
                    <div>
                        <Button color="primary" onClick={ async () => convert( await fetchFile( CAPTIONS ) ) } style="outline">{ captions.sample }</Button>
                    </div>
                </div>

                <pre className="max-h-96 min-w-0 overflow-auto rounded-box bg-base-100 p-3 text-xs">{ written ?? words.empty }</pre>

            </div>

        </Container>
    ) ;
} ;

export default FilePreparationDemo ;
