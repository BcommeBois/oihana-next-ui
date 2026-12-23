/**
 * The height of a line of captions, as a share of the height of the image.
 * @type {number}
 */
const LINE_SHARE = 0.06 ;

/**
 * The line where a caption clears what covers the bottom of the image, counted
 * from the bottom — the `line` of a `VTTCue`.
 *
 * @module helpers/players/captionLine
 *
 * @param {number} covered - The height covered at the bottom, in pixels.
 * @param {number} height - The height of the image, in pixels.
 * @returns {number|'auto'} A negative line ; `'auto'`, the browser's own place, when nothing is covered.
 *
 * @example
 * ```js
 * captionLine( 80 , 400 ) ; // -5
 * ```
 */
const captionLine = ( covered , height ) =>
{
    if ( !( covered > 0 ) || !( height > 0 ) )
    {
        return 'auto' ;
    }

    return -( Math.ceil( covered / ( height * LINE_SHARE ) ) + 1 ) ;
} ;

export default captionLine ;
