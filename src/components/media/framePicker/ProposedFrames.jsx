import format from 'vegas-js-core/src/strings/fastformat' ;

import cn from '../../../themes/helpers/cn' ;

import formatMediaTime from '../../../helpers/players/formatMediaTime' ;
import spokenMediaTime from '../../../helpers/players/spokenMediaTime' ;

import useNumberFormat from '../../../hooks/useNumberFormat' ;

/**
 * The narrowest place of an image : an upright video would make very high ones.
 * @type {number}
 */
const NARROWEST = 3 / 4 ;

/**
 * The images proposed, to press. The places are there from the start, and an image that is
 * almost black leaves its own at the end, unless they all are.
 *
 * @module components/media/framePicker/ProposedFrames
 *
 * @param {Object} props
 * @param {?number} props.chosen - The instant chosen, in seconds.
 * @param {boolean} [props.disabled]
 * @param {Object} props.labels
 * @param {Function} props.onChoose - `( seconds ) => void`.
 * @param {{ done : boolean , frames : { dark : boolean , time : number , url : string }[] }} props.proposed
 * @param {number} props.ratio - The width of the video over its height.
 * @param {number[]} props.times
 */
const ProposedFrames = ( { chosen , disabled , labels , onChoose , proposed , ratio , times } ) =>
{
    const { locale } = useNumberFormat() ;

    const { done , frames } = proposed ;

    const lit   = frames.filter( ( { dark } ) => !dark ) ;
    const shown = lit.length > 0 || !done ? lit : frames ;
    const kept  = done ? shown.map( ( { time } ) => time ) : times ;

    if ( kept.length === 0 )
    {
        return null ;
    }

    const place = { aspectRatio : Math.max( NARROWEST , ratio ) } ;

    return (
        <ul aria-label={ labels.proposed ?? 'Proposed images' } className="grid grid-cols-4 gap-2 @xl:grid-cols-8">
            { kept.map( time =>
            {
                const frame = shown.find( one => one.time === time ) ;

                return (
                    <li key={ time }>
                        { frame ? (
                            <button
                                aria-label   = { format( labels.frame ?? 'Image at {0}' , spokenMediaTime( time , locale , 1 ) ) }
                                aria-pressed = { chosen === time }
                                className    = { cn(
                                    'relative block w-full cursor-pointer overflow-hidden rounded-field bg-neutral outline-offset-2 focus-visible:outline-2 focus-visible:outline-base-content disabled:cursor-not-allowed disabled:opacity-50' ,
                                    chosen === time && 'ring-3 ring-primary' ,
                                ) }
                                disabled = { disabled }
                                onClick  = { () => onChoose( time ) }
                                style    = { place }
                                type     = "button"
                            >
                                { /* biome-ignore lint/performance/noImgElement: a file of the page's own memory, that no server can make smaller. */ }
                                <img alt="" className="absolute inset-0 size-full object-contain" draggable={ false } src={ frame.url } />
                                <span className="absolute end-1 bottom-1 rounded-sm bg-black/70 px-1 text-xs text-white tabular-nums">{ formatMediaTime( time ) }</span>
                            </button>
                        ) : (
                            <div aria-hidden="true" className="skeleton w-full rounded-field" style={ place } />
                        ) }
                    </li>
                ) ;
            } ) }
        </ul>
    ) ;
} ;

ProposedFrames.displayName = 'ProposedFrames' ;

export default ProposedFrames ;
