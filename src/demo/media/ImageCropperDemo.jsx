'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Button            from '@/components/Button' ;
import Toggle            from '@/components/checkboxes/Toggle' ;
import FileDropzone      from '@/components/media/FileDropzone' ;
import ImageCropper      from '@/components/media/ImageCropper' ;
import ImageCropperModal from '@/components/media/ImageCropperModal' ;

import useI18n  from '@/contexts/locale/useI18n' ;
import useModal from '@/components/modals/hooks/useModal' ;

const EXAMPLE = '/videos/bunny.jpg' ;

const DRAWING = '/products/armchair-sage-front.svg' ;

const NO_FILES = [] ;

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
 * What is printed of a result : the file, named, and the numbers.
 */
const describe = ( { file , ...rest } ) => JSON.stringify( { file : { name : file.name , size : file.size , type : file.type } , ...rest } , null , 2 ) ;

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
 * The lab's page of `ImageCropper` : in the page with an image of the reader, an avatar
 * in a dialog, and what is refused.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.imageCropper'] - Dot notation path to the demo locale.
 */
const ImageCropperDemo = ( { path = 'demo.media.imageCropper' } = {} ) =>
{
    const { avatar : inDialog , page , refused } = useI18n( path ) ?? {} ;

    const cropper = useRef( null ) ;

    const { modalRef , open } = useModal() ;

    const [ avatar , setAvatar ] = useState( null ) ;
    const [ error  , setError  ] = useState( null ) ;
    const [ file   , setFile   ] = useState( null ) ;
    const [ ready  , setReady  ] = useState( false ) ;
    const [ resize , setResize ] = useState( false ) ;
    const [ result , setResult ] = useState( null ) ;

    const avatarUrl = useAddress( avatar?.file ) ;
    const resultUrl = useAddress( result?.file ) ;

    const take = next =>
    {
        setReady( false ) ;
        setFile( next ) ;
        setResult( null ) ;
        setError( null ) ;
    } ;

    const onCrop = async () =>
    {
        setError( null ) ;

        try
        {
            setResult( await cropper.current.crop() ) ;
        }
        catch ( { message } )
        {
            setError( message ) ;
        }
    } ;

    const aspects =
    [
        { label : page?.free } ,
        { label : '1:1'  , value : 1 } ,
        { label : '4:3'  , value : 4 / 3 } ,
        { label : '3:4'  , value : 3 / 4 } ,
        { label : '16:9' , value : 16 / 9 } ,
    ] ;

    return (
        <Container className="flex flex-col gap-12 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <Section description={ page?.description } title={ page?.title }>

                <FileDropzone
                    accept   = "image/*"
                    helper   = { page?.helper }
                    onChange = { ( [ item ] ) => item && take( item.file ) }
                    paste
                    prompt   = { page?.choose }
                    showList = { false }
                    value    = { NO_FILES }
                />

                <ImageCropper
                    alt       = ""
                    aspects   = { aspects }
                    className = "h-128 rounded-box border border-base-300"
                    file      = { file ?? undefined }
                    onChange  = { () => setReady( true ) }
                    ref       = { cropper }
                    resize    = { resize }
                    src       = { file ? undefined : EXAMPLE }
                />

                <div className="flex flex-wrap items-center gap-4">
                    <Button color="primary" disabled={ !ready } onClick={ onCrop }>{ page?.crop }</Button>
                    <Button disabled={ !file } onClick={ () => take( null ) } style="ghost">{ page?.example }</Button>
                    <Toggle checked={ resize } color="primary" inline label={ page?.resize } onChange={ event => setResize( event.target.checked ) } />
                </div>

                { error && <p className="text-sm text-error" role="alert">{ format( page?.failed ?? '{0}' , error ) }</p> }

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="flex flex-col gap-1">
                        <span className="font-mono text-sm">{ page?.result }</span>
                        <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ result ? describe( result ) : page?.empty }</pre>
                    </div>
                    { /* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */ }
                    { resultUrl && <img alt={ page?.alt } className="max-h-80 max-w-full self-center justify-self-center rounded-field bg-[repeating-conic-gradient(var(--color-base-300)_0_25%,var(--color-base-100)_0_50%)] bg-size-[1rem_1rem]" src={ resultUrl } /> }
                </div>

                <p className="text-xs text-base-content/60">{ page?.credit }</p>

            </Section>

            <Section description={ inDialog?.description } title={ inDialog?.title }>
                <div className="flex flex-wrap items-center gap-6">
                    { /* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */ }
                    <img alt={ inDialog?.alt } className="size-24 rounded-full bg-base-300 object-cover" src={ avatarUrl ?? EXAMPLE } />
                    <Button onClick={ open }>{ inDialog?.open }</Button>
                    { avatar && <pre className="overflow-x-auto rounded-box bg-base-100 p-3 text-xs">{ describe( avatar ) }</pre> }
                </div>
                <ImageCropperModal defaultValue={ avatar ?? undefined } onCrop={ setAvatar } ref={ modalRef } resize={ { maxSize : 256 } } round src={ EXAMPLE } />
            </Section>

            <Section description={ refused?.description } title={ refused?.title }>
                <ImageCropper className="h-48 rounded-box border border-base-300" src={ DRAWING } />
            </Section>

        </Container>
    ) ;
} ;

export default ImageCropperDemo ;
