'use client' ;

import isTrimmable from '../../../helpers/audio/trim/isTrimmable' ;

import useFileEdit from '../preview/useFileEdit' ;

const load = () => import( '../AudioTrimmerModal' ).then( module => module.default ) ;

const keep = ( { end , start } ) => ( { end , start } ) ;

/**
 * Cuts the sounds of a list, one at a time, by the rules of
 * {@link module:components/media/preview/useFileEdit} : a sound cut again opens from the
 * whole one, with its extract.
 *
 * @module components/media/trimmer/useFileTrim
 *
 * @param {boolean|Object} [trim=false] - The props of {@link module:components/media/AudioTrimmerModal}.
 * @returns {{ ask : Function , can : Function , failed : boolean , modal : React.ReactNode }} `ask( file , { duration , peaks } )` gives what `onTrim` gets, or `null` when it was given up. `can( file , info )` says which files have a button.
 */
const useFileTrim = ( trim = false ) =>
{
    const { ask , failed , modal } = useFileEdit( { event : 'onTrim' , keep , load , settings : trim === true ? undefined : trim || undefined } ) ;

    return {
        // Only what helps to draw the sound : the rest of what is known would be props of the dialog.
        ask : ( file , { duration , peaks } = {} ) => ask( file , { duration , peaks } ) ,
        can : ( file , info ) => Boolean( trim ) && isTrimmable( file , info?.kind ) ,
        failed ,
        modal ,
    } ;
} ;

export default useFileTrim ;
