'use client' ;

import { isCroppable } from '../../../helpers/images/cropImage' ;

import useFileEdit from '../preview/useFileEdit' ;

/**
 * Some systems give no type to the photo of a phone.
 */
const PHOTO = /\.hei[cf]$/i ;

const isImage = file => file?.type ? file.type.startsWith( 'image/' ) : PHOTO.test( file?.name ?? '' ) ;

const load = () => import( '../ImageCropperModal' ).then( module => module.default ) ;

const keep = ( { crop , flip , rotation } ) => ( { crop , flip , rotation } ) ;

/**
 * Crops the images of a list, one at a time, by the rules of
 * {@link module:components/media/preview/useFileEdit} : an image cropped again opens from
 * the one it came from, with its frame.
 *
 * @module components/media/cropper/useFileCrop
 *
 * @param {boolean|Object} [crop=false] - The props of {@link module:components/media/ImageCropperModal}, and `required`.
 * @param {{ minHeight? : number , minWidth? : number }} [rules] - The least size, when `crop` says none.
 * @returns {{ ask : Function , can : Function , failed : boolean , follow : Function , mustAsk : Function , modal : React.ReactNode }} `ask( file , known , once )` gives what `onCrop` gets, or `null` when it was given up.
 */
const useFileCrop = ( crop = false , { minHeight , minWidth } = {} ) =>
{
    const { required = false , ...settings } = crop === true ? {} : crop || {} ;

    const { follow , ...edit } = useFileEdit( { event : 'onCrop' , keep , load , settings : { minHeight , minWidth , ...settings } } ) ;

    return {
        ...edit ,
        can     : file => Boolean( crop ) && isImage( file ) && isCroppable( file ) ,
        follow  : ( from , to ) => follow( from , to , isImage( from ) && isCroppable( from ) ) ,
        // A GIF is asked for too : the dialog says why it is not taken.
        mustAsk : file => required && isImage( file ) ,
    } ;
} ;

export default useFileCrop ;
