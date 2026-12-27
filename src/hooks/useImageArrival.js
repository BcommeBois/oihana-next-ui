'use client' ;

import { useLayoutEffect , useState } from 'react' ;

import watchAddress from '../helpers/images/watchAddress' ;
import watchImage   from '../helpers/images/watchImage' ;

/**
 * Where the loading of an image stands : `ready`, `waiting`, `arrived` or
 * `failed` — see `helpers/images/watchImage`.
 *
 * `null` on the server and at hydration : an image written by the server stays
 * on show without JavaScript. The status is known before the first paint.
 *
 * @module hooks/useImageArrival
 *
 * @param {*} source - What is loaded : an address, or whatever the `<img>` shows. Another one starts again.
 * @param {Object} [options]
 * @param {boolean} [options.enabled=true] - Whether to follow it.
 * @param {React.RefObject<HTMLImageElement>} [options.imageRef] - The `<img>`. Without one, the address is read apart, as for a CSS mask.
 * @returns {?string}
 *
 * @example
 * ```jsx
 * const status = useImageArrival( icon ) ;
 * const status = useImageArrival( photo , { imageRef } ) ;
 * ```
 */
const useImageArrival = ( source , { enabled = true , imageRef } = {} ) =>
{
    const [ arrival , setArrival ] = useState( null ) ;

    useLayoutEffect( () =>
    {
        const onStatus = status => setArrival( { source , status } ) ;

        if ( !enabled )
        {
            return undefined ;
        }

        if ( !imageRef )
        {
            return watchAddress( source , onStatus ) ;
        }

        return imageRef.current ? watchImage( imageRef.current , onStatus ) : undefined ;
    }
    , [ enabled , imageRef , source ] ) ;

    return enabled && arrival?.source === source ? arrival.status : null ;
} ;

export default useImageArrival ;
