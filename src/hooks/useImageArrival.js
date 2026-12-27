'use client' ;

import { useLayoutEffect , useState } from 'react' ;

import watchImage from '../helpers/images/watchImage' ;

/**
 * Where the loading of an image stands : `ready`, `waiting`, `arrived` or
 * `failed` — see `helpers/images/watchImage`.
 *
 * `null` on the server and at hydration : an image written by the server stays
 * on show without JavaScript. The status is known before the first paint.
 *
 * @module hooks/useImageArrival
 *
 * @param {*} source - What is loaded. Another one starts again.
 * @param {Object} options
 * @param {boolean} [options.enabled=true] - Whether to follow it.
 * @param {React.RefObject<HTMLImageElement>} options.imageRef - The `<img>`.
 * @returns {?string}
 */
const useImageArrival = ( source , { enabled = true , imageRef } ) =>
{
    const [ arrival , setArrival ] = useState( null ) ;

    useLayoutEffect( () =>
    {
        const image = enabled ? imageRef.current : null ;

        return image ? watchImage( image , status => setArrival( { source , status } ) ) : undefined ;
    }
    , [ enabled , imageRef , source ] ) ;

    return enabled && arrival?.source === source ? arrival.status : null ;
} ;

export default useImageArrival ;
