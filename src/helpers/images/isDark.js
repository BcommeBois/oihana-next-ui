/**
 * Under this mean light, from `0` to `255`, there is nothing to see.
 * @type {number}
 */
const DARK = 16 ;

/** How many values a pixel has. */
const CHANNELS = 4 ;

/**
 * Whether an image is almost black : the first instants of many videos.
 *
 * @module helpers/images/isDark
 *
 * @param {ArrayLike<number>} pixels - The `data` of an `ImageData`. A small copy of the image is enough.
 * @returns {boolean} `true` without any pixel.
 *
 * @example
 * ```js
 * isDark( context.getImageData( 0 , 0 , 32 , 32 ).data ) ;
 * ```
 */
const isDark = pixels =>
{
    let light = 0 ;

    for ( let rank = 0 ; rank < pixels.length ; rank += CHANNELS )
    {
        light += 0.2126 * pixels[ rank ] + 0.7152 * pixels[ rank + 1 ] + 0.0722 * pixels[ rank + 2 ] ;
    }

    return pixels.length === 0 || light / ( pixels.length / CHANNELS ) < DARK ;
} ;

export default isDark ;
