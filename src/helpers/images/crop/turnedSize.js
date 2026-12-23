/**
 * The size of an image once it is turned.
 *
 * @module helpers/images/crop/turnedSize
 *
 * @param {{ width : number , height : number }} size
 * @param {number} [rotation=0] - `0`, `90`, `180` or `270`, clockwise.
 * @returns {{ width : number , height : number }}
 *
 * @example
 * ```js
 * turnedSize( { width : 1200 , height : 800 } , 90 ) ; // { width : 800 , height : 1200 }
 * ```
 */
const turnedSize = ( { height , width } , rotation = 0 ) => rotation % 180 === 0 ? { height , width } : { height : width , width : height } ;

export default turnedSize ;
