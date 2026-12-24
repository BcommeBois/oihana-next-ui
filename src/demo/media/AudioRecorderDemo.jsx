'use client' ;

import { useState } from 'react' ;

import Badge         from '@/components/Badge' ;
import AudioRecorder from '@/components/media/AudioRecorder' ;

import useI18n from '@/contexts/locale/useI18n' ;

import { RECORDER_STATUS } from '@/hooks/useAudioRecorder' ;

import Container from '@/display/Container' ;

/**
 * The length of the short example, in seconds.
 */
const SHORT = 10 ;

/**
 * What the application gets, in a text one can read.
 */
const describe = note => note && (
{
    duration : note.duration ,
    file     : { name : note.file.name , size : note.file.size , type : note.file.type } ,
    peaks    : note.peaks && `[ ${ note.peaks.slice( 0 , 5 ).join( ' , ' ) } , … ] × ${ note.peaks.length }` ,
} ) ;

/**
 * Lab demo of the voice recorder : a field with what it gives, and a short one.
 *
 * @module demo/media/AudioRecorderDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.audioRecorder'] - Dot notation path to the demo locale.
 */
const AudioRecorderDemo = ( { path = 'demo.media.audioRecorder' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ note   , setNote   ] = useState( null ) ;
    const [ status , setStatus ] = useState( RECORDER_STATUS.IDLE ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <p className="text-base-content/70">{ t.description }</p>

            <AudioRecorder className="max-w-2xl" helper={ t.helper } label={ t.label } name="note" onChange={ setNote } onStatus={ setStatus } trim value={ note } />

            <p className="flex items-center gap-2 text-sm">
                { t.status }
                <Badge color={ status === RECORDER_STATUS.RECORDING ? 'error' : 'neutral' } size="sm">{ status }</Badge>
            </p>

            <div className="flex max-w-2xl flex-col gap-2">
                <p className="text-sm font-medium">{ t.received }</p>
                <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ JSON.stringify( describe( note ) , null , 2 ) }</pre>
            </div>

            <AudioRecorder className="max-w-2xl" label={ t.short } maxDuration={ SHORT } />

        </Container>
    ) ;
} ;

export default AudioRecorderDemo ;
