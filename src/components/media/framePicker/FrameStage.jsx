import { useRef } from 'react' ;

import cn from '../../../themes/helpers/cn' ;

import FrameSlider       from './FrameSlider' ;
import ProposedFrames    from './ProposedFrames' ;
import standIn           from './standIn' ;
import useFrameChoice    from './useFrameChoice' ;
import useProposedFrames from './useProposedFrames' ;

import { VIDEO_FRAME_STATUS } from './videoFrameStatus' ;

const { LOADING , UNREADABLE } = VIDEO_FRAME_STATUS ;

/** The shape of the place while the video opens. */
const WIDE = 16 / 9 ;

/**
 * One video : its image, the slider under it, and the images proposed. While the video moves, the
 * nearest of them stands in its place : on a phone, it may take half a second to get there.
 *
 * @module components/media/framePicker/FrameStage
 *
 * @param {Object} props - Those of {@link module:components/media/VideoFramePicker}, and :
 * @param {Object} props.labels
 * @param {Blob|string} props.source
 */
const FrameStage = ( { count , disabled , labels , name , onChange , onStatus , size , source , time , timeout } ) =>
{
    const host = useRef( null ) ;

    const { choose , chosen , commit , duration , move , position , ratio , shown , status , times } = useFrameChoice( { count , host , name , onChange , onStatus , size , source , time , timeout } ) ;

    const proposed = useProposedFrames( source , { duration , times , timeout } ) ;

    if ( status === UNREADABLE )
    {
        return <p className="grid min-h-32 place-items-center rounded-box border border-base-300 p-6 text-center text-sm text-base-content/70" role="alert">{ labels.unreadable ?? 'This video cannot be read here.' }</p> ;
    }

    const loading = status === LOADING ;
    const meanwhile = loading ? null : standIn( proposed.frames , position , shown ) ;

    return (
        <div aria-busy={ loading || undefined } className="flex flex-col gap-3">

            <div
                className = { cn( 'relative max-h-[min(24rem,50svh)] w-full overflow-hidden rounded-box bg-neutral' , disabled && 'opacity-50' ) }
                ref       = { host }
                style     = { { aspectRatio : ratio ?? WIDE } }
            >
                { loading && (
                    <div className="absolute inset-0 z-1 grid place-items-center bg-neutral text-neutral-content" role="status">
                        <span aria-hidden="true" className="loading loading-spinner loading-lg" />
                        <span className="sr-only">{ labels.loading ?? 'Opening the video' }</span>
                    </div>
                ) }
                { /* biome-ignore lint/performance/noImgElement: a file of the page's own memory, that no server can make smaller. */ }
                { meanwhile && <img alt="" className="pointer-events-none absolute inset-0 z-1 size-full bg-neutral object-contain" draggable={ false } src={ meanwhile.url } /> }
            </div>

            { !loading && (
                <>
                    <FrameSlider disabled={ disabled } duration={ duration } labels={ labels } onChoose={ choose } onCommit={ commit } onMove={ move } position={ position } />
                    <ProposedFrames chosen={ chosen } disabled={ disabled } labels={ labels } onChoose={ choose } proposed={ proposed } ratio={ ratio } times={ times } />
                </>
            ) }

        </div>
    ) ;
} ;

FrameStage.displayName = 'FrameStage' ;

export default FrameStage ;
