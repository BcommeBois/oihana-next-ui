import { useEffect , useId , useImperativeHandle , useLayoutEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import cropImage           from '../../../helpers/images/cropImage' ;
import { RESIZE_DEFAULTS } from '../../../helpers/images/resizeImage' ;

import CropFields   from './CropFields' ;
import CropFrame    from './CropFrame' ;
import CropToolbar  from './CropToolbar' ;
import useCropState from './useCropState' ;

/**
 * The room around the image, for the handles : half of one for a finger.
 */
const MARGIN = 24 ;

/**
 * A small image is shown larger than it is, to be cropped with ease.
 */
const LARGEST_SCALE = 4 ;

/**
 * How long the frame rests before its size is read aloud, in milliseconds.
 */
const SAID_AFTER = 600 ;

/**
 * `true` is the size and the quality of `resizeImage`, the type being kept.
 */
const resizeOptions = resize => resize === true ? { maxSize : RESIZE_DEFAULTS.maxSize , quality : RESIZE_DEFAULTS.quality } : resize || {} ;

/**
 * The image once it is read, its frame and its bar.
 *
 * @module components/media/cropper/CropStage
 *
 * @param {Object} props - Those of {@link module:components/media/ImageCropper}, and :
 * @param {Object} props.labels
 * @param {{ width : number , height : number }} props.size - The image, upright.
 * @param {{ file : File|Blob , url : string }} props.source
 */
const CropStage = ( { alt = '' , aspect , aspects , defaultValue , labels , minHeight , minWidth , onChange , ref , resize , round , size , source , toolbarProps } ) =>
{
    const fieldsId = useId() ;

    const stageRef = useRef( null ) ;

    const [ fieldsShown , setFieldsShown ] = useState( false ) ;
    const [ room        , setRoom        ] = useState( null ) ;
    const [ said        , setSaid        ] = useState( '' ) ;

    const min = { height : minHeight , width : minWidth } ;

    const state = useCropState( { aspect , defaultValue , min , size } ) ;

    const { bounds , flip , rotation , rounded , whole } = state ;

    useLayoutEffect( () =>
    {
        const node = stageRef.current ;

        const measure = () => setRoom( { height : node.clientHeight - 2 * MARGIN , width : node.clientWidth - 2 * MARGIN } ) ;

        measure() ;

        const observer = new ResizeObserver( measure ) ;
        observer.observe( node ) ;

        return () => observer.disconnect() ;
    }
    , [] ) ;

    const { height , width , x , y } = rounded ;

    // The host's function may be new at every render, the crop is not.
    const latest = useRef( null ) ;
    useEffect( () =>
    {
        latest.current = onChange ;
    } ) ;

    useEffect( () =>
    {
        latest.current?.( { crop : { height , width , x , y } , flip , rotation } ) ;
    }
    , [ flip , height , rotation , width , x , y ] ) ;

    const words = format( labels.said ?? '{0} by {1} pixels, {2} from the left, {3} from the top' , width , height , x , y ) ;

    useEffect( () =>
    {
        const timer = setTimeout( () => setSaid( words ) , SAID_AFTER ) ;
        return () => clearTimeout( timer ) ;
    }
    , [ words ] ) ;

    useImperativeHandle( ref , () => (
    {
        crop : async () =>
        {
            const options = resizeOptions( resize ) ;
            const fits    = !options.type && !( options.maxSize > 0 && Math.max( width , height ) > options.maxSize ) ;

            // Encoding it again would only lose some of it.
            const result = whole && fits
                ? { file : source.file , height , width }
                : await cropImage( source.file , { ...options , crop : rounded , flip , rotation } ) ;

            return { ...result , crop : rounded , flip , rotation } ;
        } ,
        mirror : state.mirror ,
        reset  : state.reset ,
        turn   : state.turn ,
    } ) ) ;

    const scale = room ? Math.max( 0 , Math.min( room.width / bounds.width , room.height / bounds.height , LARGEST_SCALE ) ) : 0 ;

    return (
        <>
            { toolbarProps !== false && (
                <CropToolbar
                    aspects     = { aspects }
                    fieldsId    = { fieldsId }
                    fieldsShown = { fieldsShown }
                    labels      = { labels }
                    onFields    = { () => setFieldsShown( !fieldsShown ) }
                    show        = { toolbarProps }
                    state       = { state }
                />
            ) }

            { fieldsShown && <CropFields id={ fieldsId } labels={ labels } state={ state } /> }

            <div className="relative grid min-h-0 flex-1 place-items-center overflow-hidden select-none" ref={ stageRef }>
                { scale > 0 && (
                    <div className="relative" style={ { height : bounds.height * scale , width : bounds.width * scale } }>
                        { /* biome-ignore lint/performance/noImgElement: a local object URL, nothing for next/image to optimise. */ }
                        <img
                            alt       = { alt }
                            className = "pointer-events-none absolute top-1/2 left-1/2 max-w-none"
                            draggable = { false }
                            src       = { source.url }
                            style     = { {
                                height    : size.height * scale ,
                                transform : `translate( -50% , -50% ) scaleX( ${ flip ? -1 : 1 } ) rotate( ${ rotation }deg )` ,
                                width     : size.width * scale ,
                            } }
                        />
                        <CropFrame labels={ labels } min={ min } round={ round } scale={ scale } state={ state } />
                    </div>
                ) }
            </div>

            <span aria-live="polite" className="sr-only">{ said }</span>
        </>
    ) ;
} ;

CropStage.displayName = 'CropStage' ;

export default CropStage ;
