import { useEffect , useState } from 'react' ;

import fetchFile       from '../../../helpers/files/fetchFile' ;
import { isCroppable } from '../../../helpers/images/cropImage' ;

const NOTHING = Object.freeze( { file : null , reason : null , url : null } ) ;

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
            fetchFile( src , { name : 'image' , signal : controller.signal } ).then( given => !controller.signal.aborted && show( given ) , () =>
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
