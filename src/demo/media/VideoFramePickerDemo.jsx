'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Button       from '@/components/Button' ;
import FileDropzone from '@/components/media/FileDropzone' ;

import VideoFramePicker , { VIDEO_FRAME_STATUS } from '@/components/media/VideoFramePicker' ;

import useI18n from '@/contexts/locale/useI18n' ;

import readVideoFrames from '@/helpers/media/readVideoFrames' ;

const EXAMPLE = '/videos/bunny.mp4' ;

const MISSING = '/videos/missing.mp4' ;

const NO_FILES = [] ;

/** In seconds. */
const KEPT = { time : 12.4 } ;

const SIX = 6 ;

/**
 * An image file, shown : its address is freed with it.
 */
const Picture = ( { alt , className , image } ) =>
{
    const [ url , setUrl ] = useState( null ) ;

    useEffect( () =>
    {
        const address = URL.createObjectURL( image ) ;
        setUrl( address ) ;

        return () => URL.revokeObjectURL( address ) ;
    }
    , [ image ] ) ;

    // biome-ignore lint/performance/noImgElement: a file of the page's own memory.
    return url && <img alt={ alt } className={ className } src={ url } /> ;
} ;

/**
 * Its content only while it is near the screen : a phone opens few videos at once.
 */
const Nearby = ( { children } ) =>
{
    const [ near , setNear ] = useState( false ) ;

    const place = useRef( null ) ;

    useEffect( () =>
    {
        const observer = new IntersectionObserver( entries => setNear( entries.at( -1 ).isIntersecting ) ) ;

        observer.observe( place.current ) ;

        return () => observer.disconnect() ;
    }
    , [] ) ;

    return <div className="min-h-80" ref={ place }>{ near && children }</div> ;
} ;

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
 * The images read without the component, as they come.
 */
const Frames = ( { t } ) =>
{
    const [ error  , setError  ] = useState( null ) ;
    const [ frames , setFrames ] = useState( [] ) ;
    const [ took   , setTook   ] = useState( null ) ;

    const reading = useRef( null ) ;

    const [ busy , setBusy ] = useState( false ) ;

    useEffect( () => () => reading.current?.abort() , [] ) ;

    const read = async () =>
    {
        const controller = new AbortController() ;
        const start      = performance.now() ;

        reading.current = controller ;

        setBusy( true ) ;
        setError( null ) ;
        setFrames( [] ) ;
        setTook( null ) ;

        try
        {
            await readVideoFrames( EXAMPLE , { count : SIX , onFrame : frame => setFrames( before => [ ...before , frame ] ) , signal : controller.signal } ) ;
            setTook( ( ( performance.now() - start ) / 1000 ).toFixed( 1 ) ) ;
        }
        catch ( { message , name } )
        {
            setError( name === 'AbortError' ? null : message ) ;
        }

        setBusy( false ) ;
    } ;

    return (
        <>
            <div className="flex flex-wrap items-center gap-4">
                <Button color="primary" disabled={ busy } onClick={ read }>{ t?.read }</Button>
                <Button disabled={ !busy } onClick={ () => reading.current?.abort() } style="ghost">{ t?.stop }</Button>
                { took && <span className="text-sm tabular-nums">{ format( t?.took ?? '{0} {1}' , frames.length , took ) }</span> }
            </div>

            { error && <p className="text-sm text-error" role="alert">{ format( t?.failed ?? '{0}' , error ) }</p> }

            <div className="flex flex-wrap gap-2">
                { frames.map( ( { file , time } ) => <Picture alt={ `${ time } s` } className="h-24 rounded-field" image={ file } key={ time } /> ) }
            </div>
        </>
    ) ;
} ;

/**
 * The lab's demo of `VideoFramePicker` : with a video of the reader, in a narrow place
 * opened again on a choice, its two other states, and the images alone.
 *
 * @module demo/media/VideoFramePickerDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.videoFramePicker'] - Dot notation path to the demo locale.
 */
const VideoFramePickerDemo = ( { path = 'demo.media.videoFramePicker' } = {} ) =>
{
    const { frames , narrow , page , states , title } = useI18n( path ) ?? {} ;

    const [ choice , setChoice ] = useState( null ) ;
    const [ file   , setFile   ] = useState( null ) ;
    const [ saved  , setSaved  ] = useState( null ) ;
    const [ status , setStatus ] = useState( VIDEO_FRAME_STATUS.LOADING ) ;

    const take = next =>
    {
        setFile( next ) ;
        setChoice( null ) ;
        setSaved( null ) ;
    } ;

    const { file : image , ...facts } = choice ?? {} ;

    return (
        <Container className="flex flex-col gap-12 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ title }</h2>

            <Section description={ page?.description } title={ page?.title }>

                <FileDropzone
                    accept   = "video/*"
                    helper   = { page?.helper }
                    onChange = { ( [ item ] ) => item && take( item.file ) }
                    prompt   = { page?.choose }
                    showList = { false }
                    value    = { NO_FILES }
                />

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

                    <VideoFramePicker
                        file     = { file ?? undefined }
                        onChange = { setChoice }
                        onStatus = { setStatus }
                        src      = { file ? undefined : EXAMPLE }
                    />

                    <div className="flex flex-col gap-3">
                        <p className="text-sm font-medium">{ page?.result }</p>
                        { image ? (
                            <>
                                <Picture alt={ page?.alt ?? '' } className="max-h-60 self-start rounded-box" image={ image } />
                                <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ JSON.stringify( { file : { name : image.name , size : image.size , type : image.type } , ...facts } , null , 2 ) }</pre>
                            </>
                        ) : <p className="text-sm text-base-content/70">{ page?.empty }</p> }
                    </div>

                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <Button color="primary" disabled={ !choice || status !== VIDEO_FRAME_STATUS.READY } onClick={ () => setSaved( facts.time ) }>{ page?.save }</Button>
                    <Button disabled={ !file } onClick={ () => take( null ) } style="ghost">{ page?.example }</Button>
                    <code className="text-xs">{ format( page?.status ?? '{0}' , status ) }</code>
                    { saved !== null && <span className="text-sm tabular-nums">{ format( page?.saved ?? '{0}' , `${ saved } s` ) }</span> }
                </div>

                <p className="text-xs text-base-content/70">{ page?.credit }</p>

            </Section>

            <Section description={ narrow?.description } title={ narrow?.title }>
                <div className="w-85 max-w-full rounded-box border border-base-300 bg-base-100 p-3">
                    <Nearby><VideoFramePicker defaultValue={ KEPT } src={ EXAMPLE } /></Nearby>
                </div>
            </Section>

            <Section description={ states?.description } title={ states?.title }>
                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
                    <Nearby><VideoFramePicker count={ 4 } disabled src={ EXAMPLE } /></Nearby>
                    <Nearby><VideoFramePicker src={ MISSING } /></Nearby>
                </div>
            </Section>

            <Section description={ frames?.description } title={ frames?.title }>
                <Frames t={ frames } />
            </Section>

        </Container>
    ) ;
} ;

export default VideoFramePickerDemo ;
