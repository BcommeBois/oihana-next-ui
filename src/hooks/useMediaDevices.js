'use client' ;

import { useEffect , useState } from 'react' ;

const NO_DEVICES = [] ;

/**
 * The cameras or the microphones of the device, to choose one.
 *
 * 🚨 A browser does not name them before it has opened one : give the stream, and the
 * list comes once it is there. It follows what is plugged and unplugged.
 *
 * @module hooks/useMediaDevices
 *
 * @param {'videoinput'|'audioinput'|'audiooutput'} kind
 * @param {?MediaStream} stream - What {@link module:hooks/useMediaStream} opened.
 * @returns {Array<{ id : string , label : string }>} Empty until a stream was given ; it stays while another one opens.
 *
 * @example
 * ```jsx
 * const cameras = useMediaDevices( 'videoinput' , stream ) ;
 * ```
 */
const useMediaDevices = ( kind , stream ) =>
{
    const [ devices , setDevices ] = useState( NO_DEVICES ) ;

    useEffect( () =>
    {
        const media = stream && navigator.mediaDevices ;

        if ( !media?.enumerateDevices )
        {
            return ;
        }

        let left = false ;

        const read = async () =>
        {
            const found = await media.enumerateDevices().catch( () => NO_DEVICES ) ;

            if ( !left )
            {
                setDevices( found.filter( device => device.kind === kind && device.deviceId ).map( ( { deviceId : id , label } ) => ( { id , label } ) ) ) ;
            }
        } ;

        read() ;

        media.addEventListener?.( 'devicechange' , read ) ;

        return () =>
        {
            left = true ;
            media.removeEventListener?.( 'devicechange' , read ) ;
        } ;
    }
    , [ kind , stream ] ) ;

    return devices ;
} ;

export default useMediaDevices ;
