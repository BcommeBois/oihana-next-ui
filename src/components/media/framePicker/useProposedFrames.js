import { useEffect , useState } from 'react' ;

import readVideoFrames from '../../../helpers/media/readVideoFrames' ;

const NOTHING = Object.freeze( { done : false , frames : [] } ) ;

/**
 * The side of an image, in pixels : a quarter of a wide picker, on a dense screen.
 * @type {number}
 */
const SIZE = 320 ;

/**
 * The images proposed, one after the other, with an address to show them.
 *
 * It is a second reading of the video : with one alone, the slider would wait for the last
 * image. What fails leaves the images already there.
 *
 * @module components/media/framePicker/useProposedFrames
 *
 * @param {Blob|string} source - The same all along.
 * @param {Object} options
 * @param {?number} options.duration - Of the video ; nothing is read before it is known.
 * @param {number[]} options.times
 * @param {number} options.timeout
 * @returns {{ done : boolean , frames : { dark : boolean , time : number , url : string }[] }}
 */
const useProposedFrames = ( source , { duration , times , timeout } ) =>
{
    const [ proposed , setProposed ] = useState( NOTHING ) ;

    const wanted = duration !== null && times.length > 0 ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: another source is another component, and the instants come from the duration.
    useEffect( () =>
    {
        if ( !wanted )
        {
            return undefined ;
        }

        const controller = new AbortController() ;

        const { signal } = controller ;

        const urls = [] ;

        const onFrame = ( { dark , file , time } ) =>
        {
            const url = URL.createObjectURL( file ) ;

            urls.push( url ) ;
            setProposed( ( { done , frames } ) => ( { done , frames : [ ...frames , { dark , time , url } ] } ) ) ;
        } ;

        setProposed( NOTHING ) ;

        readVideoFrames( source , { onFrame , signal , size : SIZE , timeout , times } )
            .catch( () => {} )
            .then( () => !signal.aborted && setProposed( ( { frames } ) => ( { done : true , frames } ) ) ) ;

        return () =>
        {
            controller.abort() ;

            for ( const url of urls )
            {
                URL.revokeObjectURL( url ) ;
            }
        } ;
    }
    , [ wanted ] ) ;

    return proposed ;
} ;

export default useProposedFrames ;
