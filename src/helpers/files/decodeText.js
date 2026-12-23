const UTF_8 = 'utf-8' ;

/**
 * The encoding of the files Windows writes when they are not in UTF-8 : the one
 * of a CSV saved by Excel.
 * @type {string}
 */
const WINDOWS = 'windows-1252' ;

/**
 * The encodings a file tells by its first bytes.
 * @type {ReadonlyArray<{ encoding : string , mark : number[] }>}
 */
const MARKS = Object.freeze(
[
    { encoding : UTF_8 ,      mark : [ 0xEF , 0xBB , 0xBF ] } ,
    { encoding : 'utf-16le' , mark : [ 0xFF , 0xFE ] } ,
    { encoding : 'utf-16be' , mark : [ 0xFE , 0xFF ] } ,
] ) ;

const LINE_ENDS = /\r\n?/g ;

/**
 * The text of a file, its accents right : the encoding its first bytes tell,
 * else UTF-8, else the one of Windows. The ends of the lines are made the same.
 *
 * @module helpers/files/decodeText
 *
 * @param {Uint8Array} bytes
 * @param {Object} [options]
 * @param {boolean} [options.truncated=false] - The bytes stop anywhere : a letter cut in two at the end is left out.
 * @returns {string}
 *
 * @example
 * ```js
 * decodeText( new Uint8Array( [ 0xE9 , 0x74 , 0xE9 ] ) ) ; // 'été'
 * ```
 */
const decodeText = ( bytes , { truncated = false } = {} ) =>
{
    const marked = MARKS.find( ( { mark } ) => mark.every( ( byte , rank ) => bytes[ rank ] === byte ) )?.encoding ;

    const decode = ( encoding , fatal ) => new TextDecoder( encoding , { fatal } ).decode( bytes , { stream : truncated } ) ;

    let text ;

    try
    {
        text = decode( marked ?? UTF_8 , !marked ) ;
    }
    catch
    {
        text = decode( WINDOWS , false ) ;
    }

    return text.replace( LINE_ENDS , '\n' ) ;
} ;

export default decodeText ;
