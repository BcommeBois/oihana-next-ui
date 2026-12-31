'use client' ;

import { isCroppable } from '../../../helpers/images/cropImage' ;

import isImageFile from '../preview/isImageFile' ;
import useFileEdit from '../preview/useFileEdit' ;

const load = () => import( '../ImageAnnotatorModal' ).then( module => module.default ) ;

const keep = ( { annotations } ) => annotations ;

const isDrawable = file => isImageFile( file ) && isCroppable( file ) ;

/**
 * Annotates the images of a list, one at a time, by the rules of
 * {@link module:components/media/preview/useFileEdit} : an image annotated again opens
 * from the one it was drawn on, and what was drawn can be changed.
 *
 * @module components/media/annotator/useFileAnnotate
 *
 * @param {boolean|Object} [annotate=false] - The props of {@link module:components/media/ImageAnnotatorModal}.
 * @returns {{ ask : Function , can : Function , failed : boolean , follow : Function , modal : React.ReactNode }} `ask( file )` gives what `onSave` gets, or `null` when it was given up.
 */
const useFileAnnotate = ( annotate = false ) =>
{
    const { follow , ...edit } = useFileEdit( { event : 'onSave' , keep , load , settings : annotate === true ? undefined : annotate || undefined } ) ;

    return {
        ...edit ,
        can    : file => Boolean( annotate ) && isDrawable( file ) ,
        follow : ( from , to ) => follow( from , to , isDrawable( from ) ) ,
    } ;
} ;

export default useFileAnnotate ;
