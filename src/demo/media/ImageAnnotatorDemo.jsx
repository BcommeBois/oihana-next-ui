'use client' ;

import { useEffect , useMemo , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Button              from '@/components/Button' ;
import FileDropzone        from '@/components/media/FileDropzone' ;
import ImageAnnotator      from '@/components/media/ImageAnnotator' ;
import ImageAnnotatorModal from '@/components/media/ImageAnnotatorModal' ;

import useI18n  from '@/contexts/locale/useI18n' ;
import useModal from '@/components/modals/hooks/useModal' ;

import formatFileSize from '@/helpers/files/formatFileSize' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const EXAMPLE = '/videos/bunny.jpg' ;

const NO_FILES = [] ;

const FRAME = 'max-h-96 max-w-full self-start rounded-field border border-base-300' ;

/**
 * The address of a file to show it, released with it.
 *
 * @param {?File} file
 * @returns {?string}
 */
const useAddress = ( file ) =>
{
    const [ address , setAddress ] = useState( null ) ;

    useEffect( () =>
    {
        if ( !file )
        {
            setAddress( null ) ;
            return ;
        }

        const url = URL.createObjectURL( file ) ;
        setAddress( url ) ;

        return () => URL.revokeObjectURL( url ) ;
    }
    , [ file ] ) ;

    return address ;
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
 * An image that was kept, with its size.
 */
const Result = ( { alt , result , words } ) =>
{
    const { locale } = useNumberFormat() ;

    const url = useAddress( result?.file ) ;

    return url && (
        <figure className="flex flex-col gap-1">
            { /* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */ }
            <img alt={ alt } className={ FRAME } src={ url } />
            <figcaption className="text-xs text-base-content/60">{ format( words ?? '{0} × {1} px, {2}' , result.width , result.height , formatFileSize( result.file.size , locale ) ) }</figcaption>
        </figure>
    ) ;
} ;

/**
 * The lab's page of `ImageAnnotator` : in a dialog with an image of the reader, in the
 * page, and with fewer tools.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.imageAnnotator'] - Dot notation path to the demo locale.
 */
const ImageAnnotatorDemo = ( { path = 'demo.media.imageAnnotator' } = {} ) =>
{
    const { choice , dialog , page } = useI18n( path ) ?? {} ;

    const { modalRef , open } = useModal() ;

    const annotator = useRef( null ) ;

    const [ file   , setFile   ] = useState( null ) ;
    const [ kept   , setKept   ] = useState( null ) ;
    const [ data   , setData   ] = useState( [] ) ;
    const [ result , setResult ] = useState( null ) ;

    const address = useAddress( file ) ;

    const take = next =>
    {
        setFile( next ) ;
        setKept( null ) ;
    } ;

    const first = useMemo( () =>
    [
        { color : '#00d13b' , id : 1 , size : 7 , text : page?.text ?? '' , type : 'text' , x : 860 , y : 150 } ,
        { color : '#00d13b' , id : 2 , size : 7 , type : 'arrow' , x1 : 850 , x2 : 670 , y1 : 172 , y2 : 172 } ,
        { color : '#ef2b2d' , id : 3 , size : 7 , type : 'rectangle' , x1 : 560 , x2 : 745 , y1 : 10 , y2 : 110 } ,
        { id : 4 , look : 'tiles' , size : 7 , tones : [ [ 236 , 186 , 190 ] , [ 166 , 116 , 120 ] ] , type : 'hide' , x1 : 0 , x2 : 140 , y1 : 0 , y2 : 215 } ,
        { color : '#ffd60a' , id : 5 , points : [ [ 520 , 660 ] , [ 800 , 660 ] ] , size : 7 , type : 'marker' } ,
        { color : '#ef2b2d' , id : 6 , number : 1 , size : 7 , stamp : 'number' , turn : 0 , type : 'stamp' , x : 500 , y : 60 } ,
    ] , [ page?.text ] ) ;

    return (
        <Container className="flex flex-col gap-12 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <Section description={ dialog?.description } title={ dialog?.title }>

                <FileDropzone
                    accept   = "image/*"
                    helper   = { dialog?.helper }
                    onChange = { ( [ item ] ) => item && take( item.file ) }
                    paste
                    prompt   = { dialog?.choose }
                    screenCapture
                    showList = { false }
                    value    = { NO_FILES }
                />

                <div className="flex flex-wrap items-center gap-4">
                    <Button color="primary" onClick={ open }>{ dialog?.open }</Button>
                    <Button disabled={ !file && !kept } onClick={ () => take( null ) } style="ghost">{ dialog?.example }</Button>
                </div>

                { kept
                    ? <Result alt={ dialog?.alt } result={ kept } words={ dialog?.size } />
                    /* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */
                    : <img alt={ dialog?.before } className={ FRAME } src={ address ?? EXAMPLE } /> }

                <ImageAnnotatorModal
                    defaultValue = { kept?.annotations }
                    file         = { file ?? undefined }
                    onSave       = { setKept }
                    ref          = { modalRef }
                    src          = { file ? undefined : EXAMPLE }
                />

            </Section>

            <Section description={ page?.description } title={ page?.title }>

                <ImageAnnotator className="h-128 rounded-box border border-base-300" defaultTool="select" defaultValue={ first } key={ page?.text } onChange={ setData } ref={ annotator } src={ EXAMPLE } />

                <div>
                    <Button color="primary" onClick={ async () => setResult( await annotator.current?.save() ) }>{ page?.save }</Button>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <Result alt={ dialog?.alt } result={ result } words={ dialog?.size } />
                    <div className="flex min-w-0 flex-col gap-1">
                        <span className="font-mono text-sm">{ page?.data }</span>
                        <pre className="max-h-72 overflow-auto rounded-box bg-base-100 p-3 text-xs">{ JSON.stringify( data , null , 2 ) }</pre>
                    </div>
                </div>

                <p className="text-xs text-base-content/60">{ page?.credit }</p>

            </Section>

            <Section description={ choice?.description } title={ choice?.title }>
                <ImageAnnotator
                    className   = "h-96 rounded-box border border-base-300"
                    colors      = { [ { label : choice?.brand , value : '#7c3aed' } , { label : choice?.alert , value : '#db2777' } ] }
                    defaultLook = "plain"
                    shapes      = { [ 'rectangle' , 'ellipse' ] }
                    src         = { EXAMPLE }
                    tools       = { [ 'hide' , 'shape' ] }
                />
            </Section>

        </Container>
    ) ;
} ;

export default ImageAnnotatorDemo ;
