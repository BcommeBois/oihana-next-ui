/**
 * The image shown in place of the video while it moves : the one proposed nearest to the
 * instant asked, or `null` when the video itself is nearer.
 *
 * @module components/media/framePicker/standIn
 *
 * @param {{ time : number , url : string }[]} frames - The images already read.
 * @param {number} position - The instant asked, in seconds.
 * @param {?number} shown - The one of the image on the screen ; `null` without one.
 * @returns {?{ time : number , url : string }}
 */
const standIn = ( frames , position , shown ) =>
{
    const away = time => Math.abs( time - position ) ;

    let distance = shown === null ? Infinity : away( shown ) ;
    let nearest  = null ;

    for ( const frame of frames )
    {
        if ( away( frame.time ) < distance )
        {
            distance = away( frame.time ) ;
            nearest  = frame ;
        }
    }

    return nearest ;
} ;

export default standIn ;
