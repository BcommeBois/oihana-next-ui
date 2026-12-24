'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Button            from '@/components/Button' ;
import AudioTrimmer      from '@/components/media/AudioTrimmer' ;
import AudioTrimmerModal from '@/components/media/AudioTrimmerModal' ;
import FileDropzone      from '@/components/media/FileDropzone' ;
import AudioPlayer       from '@/components/players/AudioPlayer' ;

import useI18n  from '@/contexts/locale/useI18n' ;
import useModal from '@/components/modals/hooks/useModal' ;

const EXAMPLE = '/sounds/bunny.m4a' ;

const VIDEO = '/videos/bunny.mp4' ;

const NO_FILES = [] ;

/**
 * What is printed of a result : the file, named, and the numbers.
 */
const describe = ( { file , peaks , ...rest } ) => JSON.stringify(
{
    file  : { name : file.name , size : file.size , type : file.type } ,
    ...rest ,
    peaks : peaks && `[ ${ peaks.slice( 0 , 5 ).join( ' , ' ) } , … ] × ${ peaks.length }` ,
} , null , 2 ) ;

/**
 * A section of the demo : its title, a sentence, and what it shows.
 */
const Section = ( { children , description , title } ) => (
    <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold border-b-2 border-primary pb-2">{ title }</h3>
        <p className="text-base-content/70">{ description }</p>
        { children }
    </div>
) ;

/**
 * A new sound : a player, and what came with it.
 */
const Result = ( { result } ) =>
{
    const [ url , setUrl ] = useState( null ) ;

    useEffect( () =>
    {
        const address = URL.createObjectURL( result.file ) ;
        setUrl( address ) ;

        return () => URL.revokeObjectURL( address ) ;
    }
    , [ result ] ) ;

    return (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            { url && <AudioPlayer duration={ result.duration } peaks={ result.peaks } src={ url } title={ result.file.name } /> }
            <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ describe( result ) }</pre>
        </div>
    ) ;
} ;

/**
 * The lab's demo of `AudioTrimmer` : in the page with a sound of the reader, in a dialog
 * that opens again on the same extract, and what is refused.
 *
 * @module demo/media/AudioTrimmerDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.audioTrimmer'] - Dot notation path to the demo locale.
 */
const AudioTrimmerDemo = ( { path = 'demo.media.audioTrimmer' } = {} ) =>
{
    const { dialog , page , refused , title } = useI18n( path ) ?? {} ;

    const trimmer = useRef( null ) ;

    const { modalRef , open } = useModal() ;

    const [ busy   , setBusy   ] = useState( false ) ;
    const [ error  , setError  ] = useState( null ) ;
    const [ file   , setFile   ] = useState( null ) ;
    const [ kept   , setKept   ] = useState( null ) ;
    const [ ready  , setReady  ] = useState( false ) ;
    const [ result , setResult ] = useState( null ) ;

    const take = next =>
    {
        setReady( false ) ;
        setFile( next ) ;
        setResult( null ) ;
        setError( null ) ;
    } ;

    const onCut = async () =>
    {
        setBusy( true ) ;
        setError( null ) ;

        try
        {
            setResult( await trimmer.current.trim() ) ;
        }
        catch ( { message } )
        {
            setError( message ) ;
        }

        setBusy( false ) ;
    } ;

    return (
        <Container className="flex flex-col gap-12 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ title }</h2>

            <Section description={ page?.description } title={ page?.title }>

                <FileDropzone
                    accept   = "audio/*"
                    helper   = { page?.helper }
                    onChange = { ( [ item ] ) => item && take( item.file ) }
                    prompt   = { page?.choose }
                    showList = { false }
                    value    = { NO_FILES }
                />

                <AudioTrimmer
                    className = "rounded-box border border-base-300"
                    file      = { file ?? undefined }
                    onChange  = { () => setReady( true ) }
                    ref       = { trimmer }
                    src       = { file ? undefined : EXAMPLE }
                />

                <div className="flex flex-wrap items-center gap-4">
                    <Button color="primary" disabled={ !ready || busy } onClick={ onCut }>{ page?.cut }</Button>
                    <Button disabled={ !file } onClick={ () => take( null ) } style="ghost">{ page?.example }</Button>
                </div>

                { error && <p className="text-sm text-error" role="alert">{ format( page?.failed ?? '{0}' , error ) }</p> }

                <p className="text-sm font-medium">{ page?.result }</p>

                { result ? <Result result={ result } /> : <p className="text-sm text-base-content/70">{ page?.empty }</p> }

                <p className="text-xs text-base-content/70">{ page?.credit }</p>

            </Section>

            <Section description={ dialog?.description } title={ dialog?.title }>
                <Button className="self-start" onClick={ open }>{ dialog?.open }</Button>
                { kept && <Result result={ kept } /> }
                <AudioTrimmerModal defaultValue={ kept ?? undefined } onTrim={ setKept } ref={ modalRef } src={ EXAMPLE } />
            </Section>

            <Section description={ refused?.description } title={ refused?.title }>
                <AudioTrimmer className="rounded-box border border-base-300" src={ VIDEO } />
            </Section>

        </Container>
    ) ;
} ;

export default AudioTrimmerDemo ;
