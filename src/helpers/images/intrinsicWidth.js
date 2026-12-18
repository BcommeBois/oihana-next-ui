/**
 * The width, in pixels of the file, of the image an `<img>` shows.
 *
 * `naturalWidth` is not always that : when the `<img>` has a `srcset`, the
 * browser divides the file's width by the density it chose — a `1600w` copy
 * drawn for a `sizes` of 800 px reads as 800. The copy shown (`currentSrc`) is
 * found in the `srcset` : its `w` descriptor is its width ; with an `x`
 * descriptor, `naturalWidth` times that density. Without a `srcset`, or when
 * the copy is not found, `naturalWidth`.
 *
 * @module helpers/images/intrinsicWidth
 *
 * @param {Object} image
 * @param {string} [image.currentSrc] - The address of the copy shown, absolute.
 * @param {number} image.naturalWidth
 * @param {string} [srcSet] - The `srcset` of the `<img>`.
 * @param {string} [base] - The address relative ones are read against ; the page's by default.
 * @returns {number}
 *
 * @example
 * ```js
 * intrinsicWidth( { currentSrc : 'https://cdn.test/a-1600.jpg' , naturalWidth : 800 } , '/a-800.jpg 800w, https://cdn.test/a-1600.jpg 1600w' ) ; // 1600
 * intrinsicWidth( { currentSrc : 'https://cdn.test/a@2x.jpg' , naturalWidth : 600 } , 'https://cdn.test/a.jpg 1x, https://cdn.test/a@2x.jpg 2x' ) ; // 1200
 * intrinsicWidth( { naturalWidth : 1024 } ) ; // 1024
 * ```
 */
const intrinsicWidth = ( { currentSrc , naturalWidth } , srcSet , base ) =>
{
    if ( !srcSet || !currentSrc )
    {
        return naturalWidth ;
    }

    const root = base ?? globalThis.location?.href ;

    for ( const candidate of srcSet.split( /,\s+/ ) )
    {
        const [ url , descriptor = '1x' ] = candidate.trim().split( /\s+/ ) ;

        let href ;

        try
        {
            href = new URL( url , root ).href ;
        }
        catch
        {
            continue ;
        }

        if ( href !== currentSrc )
        {
            continue ;
        }

        const value = Number.parseFloat( descriptor ) ;

        if ( !( value > 0 ) )
        {
            return naturalWidth ;
        }

        return descriptor.endsWith( 'w' ) ? value : naturalWidth * value ;
    }

    return naturalWidth ;
} ;

export default intrinsicWidth ;
