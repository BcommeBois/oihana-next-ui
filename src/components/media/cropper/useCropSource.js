import { useEffect , useState } from 'react' ;

import { isCroppable } from '../../../helpers/images/cropImage' ;

const NOTHING = Object.freeze( { file : null , reason : null , url : null } ) ;

/**
 * An image of another address, as a file : its name is the last part of the address.
 */
const fetchImage = async ( src , signal ) =>
{
    const response = await fetch( src , { signal } ) ;

    if ( !response.ok )
    {
        throw new Error( `${ response.status }` ) ;
    }

    const blob = await response.blob() ;
    const name = decodeURIComponent( new URL( src , location.href ).pathname.split( '/' ).at( -1 ) ) || 'image' ;

    return new File( [ blob ] , name , { type : blob.type } ) ;
} ;

/**
 * The image to crop, as a file and as an address to show it. An address is fetched
 * first : the pixels of an image shown from another site cannot be written.
 *
 * @module components/media/cropper/useCropSource
 *
 * @param {?File|Blob} file
 * @param {?string} src
 * @returns {{ file : ?File|Blob , reason : ?string , url : ?string }} `reason` is the one of an `ImageCropError`.
 */
const useCropSource = ( file , src ) =>
{
    const [ source , setSource ] = useState( NOTHING ) ;

    useEffect( () =>
    {
        const controller = new AbortController() ;

        let url ;

        const show = given =>
        {
            if ( !isCroppable( given ) )
            {
                setSource( { ...NOTHING , reason : 'type' } ) ;
                return ;
            }

            url = URL.createObjectURL( given ) ;
            setSource( { file : given , reason : null , url } ) ;
        } ;

        setSource( NOTHING ) ;

        if ( file )
        {
            show( file ) ;
        }
        else if ( src )
        {
            fetchImage( src , controller.signal ).then( given => !controller.signal.aborted && show( given ) , () =>
            {
                if ( !controller.signal.aborted )
                {
                    setSource( { ...NOTHING , reason : 'address' } ) ;
                }
            } ) ;
        }

        return () =>
        {
            controller.abort() ;

            if ( url )
            {
                URL.revokeObjectURL( url ) ;
            }
        } ;
    }
    , [ file , src ] ) ;

    return source ;
} ;

export default useCropSource ;
