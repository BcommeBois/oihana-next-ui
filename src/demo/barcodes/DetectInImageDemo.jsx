'use client' ;

import { useEffect , useState } from 'react' ;

import Container from '@/display/Container' ;

import Alert            from '@/components/Alert' ;
import Badge            from '@/components/Badge' ;
import Button           from '@/components/Button' ;
import FileDropzone     from '@/components/media/FileDropzone' ;
import Loading          from '@/components/Loading' ;
import SegmentedControl from '@/components/SegmentedControl' ;

import { SCANNER_FORMATS , ZXING_FORMATS } from '@/components/barcodes/engine' ;

import detectInImage from '@/components/barcodes/engine/detectInImage' ;

import useI18n         from '@/contexts/locale/useI18n' ;
import useNumberFormat from '@/hooks/useNumberFormat' ;

import CodeReading     from '@/demo/barcodes/CodeReading' ;
import drawSampleLabel from '@/demo/barcodes/drawSampleLabel' ;
import RichText        from '@/demo/RichText' ;

const IMAGES = 'image/*' ;

/** How the two sample labels lie, in degrees. */
const SAMPLES = { straight : 0 , tilted : 15 } ;

const NO_FILES = [] ;

const FORMATS = { usual : SCANNER_FORMATS , all : Object.keys( ZXING_FORMATS ) } ;

/** On its longest side, in pixels : below it, the bars of a code may be too thin. */
const SMALL_IMAGE = 1200 ;

const percent = ( value , total ) => `${ value / total * 100 }%` ;

/**
 * detectInImage demo : a photo dropped, pasted or chosen, a frame around each code
 * read in it, and the readings.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.barcodes.detectInImage'] - Dot notation path to the demo locale.
 */
const DetectInImageDemo = ( { path = 'demo.barcodes.detectInImage' } = {} ) =>
{
    const t = useI18n( path ) ;

    const { formatNumber } = useNumberFormat() ;

    const [ kinds  , setKinds  ] = useState( 'usual' ) ;
    const [ photo  , setPhoto  ] = useState( null ) ;
    const [ result , setResult ] = useState( null ) ;
    const [ shown  , setShown  ] = useState( null ) ;

    useEffect( () =>
    {
        if ( !photo )
        {
            return ;
        }

        const url = URL.createObjectURL( photo ) ;

        setShown( { url } ) ;

        return () => URL.revokeObjectURL( url ) ;
    }
    , [ photo ] ) ;

    useEffect( () =>
    {
        if ( !photo )
        {
            return ;
        }

        const start = performance.now() ;

        let left = false ;

        const finish = outcome =>
        {
            if ( !left )
            {
                setResult( { ...outcome , duration : performance.now() - start } ) ;
            }
        } ;

        setResult( null ) ;

        detectInImage( photo , { formats : FORMATS[ kinds ] } ).then( codes => finish( { codes } ) , error => finish( { error } ) ) ;

        return () =>
        {
            left = true ;
        } ;
    }
    , [ kinds , photo ] ) ;

    const { codes , duration , error } = result ?? {} ;

    const { height , url , width } = shown ?? {} ;

    const count = codes?.length ?? 0 ;
    const small = Math.max( height , width ) < SMALL_IMAGE ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-6 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold"><RichText>{ t.title }</RichText></h2>
                <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>
            </div>

            <FileDropzone
                accept   = { IMAGES }
                helper   = { t.helper }
                label    = { t.label }
                onChange = { files => setPhoto( files.at( -1 )?.file ?? null ) }
                paste
                showList = { false }
                value    = { NO_FILES }
            />

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm">{ t.samples.label }</span>
                { Object.entries( SAMPLES ).map( ( [ key , angle ] ) => (
                    <Button key={ key } onClick={ async () => setPhoto( await drawSampleLabel( angle ) ) } size="sm" style="outline">
                        { t.samples[ key ] }
                    </Button>
                ) ) }
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm">{ t.formats.label }</span>
                <SegmentedControl
                    ariaLabel = { t.formats.label }
                    items     = { Object.keys( FORMATS ).map( key => ( { key , label : t.formats[ key ] } ) ) }
                    onChange  = { setKinds }
                    value     = { kinds }
                />
                <span className="text-xs text-base-content/60">{ t.formats.help }</span>
            </div>

            { url && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

                    <div className="relative overflow-hidden rounded-box bg-base-300">
                        <img
                            alt       = { t.photo }
                            className = "block h-auto w-full"
                            key       = { url }
                            onLoad    = { ( { currentTarget : { naturalHeight , naturalWidth } } ) => setShown( { height : naturalHeight , url , width : naturalWidth } ) }
                            src       = { url }
                        />
                        { width && count > 0 && (
                            <svg aria-hidden="true" className="absolute inset-0 h-full w-full fill-success/20 stroke-success" viewBox={ `0 0 ${ width } ${ height }` }>
                                { codes.map( ( { cornerPoints , format , value } ) => (
                                    <polygon
                                        key          = { format + value }
                                        points       = { cornerPoints.map( ( { x , y } ) => `${ x },${ y }` ).join( ' ' ) }
                                        strokeWidth  = { 3 }
                                        vectorEffect = "non-scaling-stroke"
                                    />
                                ) ) }
                            </svg>
                        ) }
                        { width && codes?.map( ( { boundingBox : { x , y } , format , value } , index ) => (
                            <span
                                className = "absolute flex"
                                key       = { format + value }
                                style     = {{ left : percent( x , width ) , top : percent( y , height ) }}
                            >
                                <Badge color="success" size="sm">{ index + 1 }</Badge>
                            </span>
                        ) ) }
                    </div>

                    <div aria-live="polite" className="flex flex-col gap-3">
                        { !result && <Loading /> }
                        { error && <Alert level="error" showCloseButton={ false }>{ t.errors[ error.reason ] ?? error.message }</Alert> }
                        { codes && count === 0 && <Alert level="info" showCloseButton={ false }>{ t.none }</Alert> }
                        { codes && small && (
                            <Alert level="warning" showCloseButton={ false }>
                                <RichText values={ [ formatNumber( width ) , formatNumber( height ) ] }>{ t.small }</RichText>
                            </Alert>
                        ) }
                        { count > 0 && (
                            <ul className="flex flex-col gap-2">
                                { codes.map( ( reading , index ) => (
                                    <CodeReading
                                        before  = { <Badge color="success" size="sm">{ index + 1 }</Badge> }
                                        key     = { reading.format + reading.value }
                                        reading = { reading }
                                    />
                                ) ) }
                            </ul>
                        ) }
                        { codes && (
                            <p className="text-xs text-base-content/60">
                                <RichText values={ [ formatNumber( Math.round( duration ) ) ] }>{ t.duration }</RichText>
                            </p>
                        ) }
                    </div>

                </div>
            ) }

        </Container>
    ) ;
} ;

DetectInImageDemo.displayName = 'DetectInImageDemo' ;

export default DetectInImageDemo ;
