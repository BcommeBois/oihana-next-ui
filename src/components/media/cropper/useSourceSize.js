import { useEffect , useState } from 'react' ;

import readImageSize from '../../../helpers/images/readImageSize' ;

/**
 * The size of an image to crop or to annotate, upright, read from its file.
 *
 * 🔑 It is the size the result is written from. An `<img>` may give another one, from the
 * one the photo declares in its EXIF : the frame would then be cut elsewhere in the file.
 *
 * @module components/media/cropper/useSourceSize
 *
 * @param {{ file : ?File|Blob , url : ?string }} source - From {@link module:components/media/cropper/useCropSource}.
 * @returns {{ failed? : boolean , size? : { height : number , width : number } }} Empty until it is read.
 */
const useSourceSize = ( source ) =>
{
    // The size of this image, not of the one before.
    const [ read , setRead ] = useState( null ) ;

    useEffect( () =>
    {
        const { file , url } = source ;

        if ( !file )
        {
            return ;
        }

        let there = true ;

        const tell = next => there && setRead( { ...next , url } ) ;

        readImageSize( file ).then( size => tell( size.width > 0 ? { size } : { failed : true } ) , () => tell( { failed : true } ) ) ;

        return () =>
        {
            there = false ;
        } ;
    }
    , [ source ] ) ;

    return read && read.url === source.url ? read : {} ;
} ;

export default useSourceSize ;
