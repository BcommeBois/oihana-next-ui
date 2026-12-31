/** How far the second tone is from the first, from `0` to `255`. @type {number} */
const GAP = 70 ;

/**
 * Where the tones are taken, in pixels of the copy : not against the area, whose own
 * pixels are mixed with their neighbours in a smaller copy.
 */
const NEAR = 2 ;
const FAR  = 6 ;

/** The most pixels looked at on one side. @type {number} */
const MOST = 200 ;

const GREY = [ 190 , 190 , 190 ] ;

const clamp = ( value , most ) => Math.min( most , Math.max( 0 , value ) ) ;

/**
 * The two tones of an area to hide : the average of what is **around** it, and one lighter
 * or darker. Nothing of the area itself is read : even its average would say something of a
 * number or of a ticked box.
 *
 * @module helpers/images/annotations/hiddenTones
 *
 * @param {{ x : number , y : number , width : number , height : number }} box - In pixels of the image.
 * @param {{ data : Uint8ClampedArray , height : number , width : number }} pixels - The image, or a smaller copy.
 * @param {number} [scale=1] - The size of the copy, for an image of `1`.
 * @returns {[ number[] , number[] ]} Red, green and blue, twice.
 */
const hiddenTones = ( box , { data , height , width } , scale = 1 ) =>
{
    const left   = Math.floor( box.x * scale ) - NEAR ;
    const top    = Math.floor( box.y * scale ) - NEAR ;
    const right  = Math.ceil( ( box.x + box.width  ) * scale ) + NEAR ;
    const bottom = Math.ceil( ( box.y + box.height ) * scale ) + NEAR ;

    const sums = [ 0 , 0 , 0 ] ;

    let count = 0 ;

    const add = ( x , y ) =>
    {
        if ( x < 0 || y < 0 || x >= width || y >= height )
        {
            return ;
        }

        const rank = ( y * width + x ) * 4 ;

        sums[ 0 ] += data[ rank ] ;
        sums[ 1 ] += data[ rank + 1 ] ;
        sums[ 2 ] += data[ rank + 2 ] ;
        count++ ;
    } ;

    const across = Math.max( 1 , Math.floor( ( right - left ) / MOST ) ) ;
    const down   = Math.max( 1 , Math.floor( ( bottom - top ) / MOST ) ) ;

    for ( let far = 0 ; far < FAR - NEAR ; far++ )
    {
        for ( let x = left ; x < right ; x += across )
        {
            add( x , top - 1 - far ) ;
            add( x , bottom + far ) ;
        }

        for ( let y = top ; y < bottom ; y += down )
        {
            add( left - 1 - far , y ) ;
            add( right + far , y ) ;
        }
    }

    // The whole image is hidden : nothing is around.
    const average = count === 0 ? GREY : sums.map( sum => Math.round( sum / count ) ) ;

    const gap = ( average[ 0 ] + average[ 1 ] + average[ 2 ] ) / 3 < 128 ? GAP : -GAP ;

    return [ average , average.map( value => clamp( value + gap , 255 ) ) ] ;
} ;

export default hiddenTones ;
