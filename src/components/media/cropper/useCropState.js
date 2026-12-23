import { useState } from 'react' ;

import fitCrop    from '../../../helpers/images/crop/fitCrop' ;
import mirrorCrop from '../../../helpers/images/crop/mirrorCrop' ;
import moveCrop   from '../../../helpers/images/crop/moveCrop' ;
import placeCrop  from '../../../helpers/images/crop/placeCrop' ;
import resizeCrop from '../../../helpers/images/crop/resizeCrop' ;
import roundCrop  from '../../../helpers/images/crop/roundCrop' ;
import turnCrop   from '../../../helpers/images/crop/turnCrop' ;
import turnedSize from '../../../helpers/images/crop/turnedSize' ;

const WHOLE = Object.freeze( { flip : false , rotation : 0 } ) ;

/**
 * What is done to an image : its crop, its turn, its mirror and its proportions, with
 * the gestures that change them. Nothing is drawn here.
 *
 * @module components/media/cropper/useCropState
 *
 * @param {Object} options
 * @param {?number} [options.aspect]
 * @param {{ crop? : Object , rotation? : number , flip? : boolean }} [options.defaultValue]
 * @param {{ width : number , height : number }} [options.min]
 * @param {{ width : number , height : number }} options.size - The image, upright.
 */
const useCropState = ( { aspect : imposed , defaultValue , min , size } ) =>
{
    const [ edit , setEdit ] = useState( () => ( { ...WHOLE , ...defaultValue } ) ) ;

    const { flip , rotation } = edit ;

    const aspect = edit.aspect === undefined ? imposed : edit.aspect ;
    const bounds = turnedSize( size , rotation ) ;

    // The one given may be of another image, or of other proportions.
    const crop = fitCrop( placeCrop( edit.crop ?? { ...bounds , x : 0 , y : 0 } , {} , { bounds , min } ) , { aspect , bounds , min } ) ;

    const rounded = roundCrop( crop , bounds ) ;

    const change = next => setEdit( { ...edit , crop , ...next } ) ;

    return {
        aspect ,
        bounds ,
        crop ,
        flip ,
        rotation ,
        rounded ,
        whole  : rotation === 0 && !flip && rounded.width === bounds.width && rounded.height === bounds.height ,

        choose : next => change( { aspect : next ?? null } ) ,
        mirror : () => change( { crop : mirrorCrop( crop , bounds ) , flip : !flip } ) ,
        move   : ( by , from = crop ) => change( { crop : moveCrop( from , by , bounds ) } ) ,
        place  : asked => change( { crop : placeCrop( rounded , asked , { aspect , bounds , min } ) } ) ,
        pull   : ( handle , by , from = crop , least = min ) => change( { crop : resizeCrop( from , handle , by , { aspect , bounds , min : least } ) } ) ,
        reset  : () => setEdit( { ...WHOLE , aspect : edit.aspect } ) ,

        // A mirrored image turns the other way for the reader to see it turn as asked.
        turn   : clockwise => change( { crop : turnCrop( crop , bounds , clockwise ) , rotation : ( rotation + ( clockwise === flip ? 270 : 90 ) ) % 360 } ) ,
    } ;
} ;

export default useCropState ;
