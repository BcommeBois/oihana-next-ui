import { ARRIVED , WAITING } from '../../helpers/images/watchImage' ;

/**
 * The classes of a fade, by where the image stands. No class for the others : an
 * image that was there already, or of which nothing is known, is simply shown.
 */
const FADES =
{
    [ ARRIVED ] : 'transition-opacity duration-[var(--image-fade,200ms)] ease-out motion-reduce:transition-none' ,
    [ WAITING ] : 'opacity-0 transition-none' ,
} ;

/**
 * The classes that fade an image in. The duration is the one of the CSS variable
 * `--image-fade`, see `themes/helpers/imageFade`.
 *
 * @param {?string} status - See `hooks/useImageArrival`.
 * @returns {string|undefined}
 */
export const getImageFadeClassNames = status => FADES[ status ] ;
