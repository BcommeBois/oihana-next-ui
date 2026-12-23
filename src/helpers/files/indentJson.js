const INDENT = '  ' ;

/**
 * Past this many levels, nobody reads the indentation, and the blanks would weigh more than the text.
 * @type {number}
 */
const MAX_DEPTH = 100 ;

const OPENINGS = '{[' ;

const CLOSINGS = '}]' ;

/**
 * The parts of a JSON : a text with its quotes, a sign, or what is between them.
 * @type {RegExp}
 */
const PARTS = /"(?:\\.|[^"\\])*"|[{}[\],:]|[^\s"{}[\],:]+/g ;

/**
 * A JSON laid out to be read, its values untouched : read and written again by
 * `JSON`, a long number would come out as another one, and a key said twice only once.
 *
 * @module helpers/files/indentJson
 *
 * @param {string} text
 * @returns {?string} `null` when it is not a JSON, or has more than a hundred levels.
 *
 * @example
 * ```js
 * indentJson( '{"id":12345678901234567890}' ) ; // '{\n  "id": 12345678901234567890\n}'
 * ```
 */
const indentJson = text =>
{
    try
    {
        JSON.parse( text ) ;
    }
    catch
    {
        return null ;
    }

    const parts = text.match( PARTS ) ?? [] ;

    let depth  = 0 ;
    let result = '' ;

    const newLine = () =>
    {
        result += `\n${ INDENT.repeat( depth ) }` ;
    } ;

    for ( const [ rank , part ] of parts.entries() )
    {
        if ( OPENINGS.includes( part ) )
        {
            result += part ;
            depth++ ;

            if ( depth > MAX_DEPTH )
            {
                return null ;
            }

            if ( !CLOSINGS.includes( parts[ rank + 1 ] ) )
            {
                newLine() ;
            }
        }
        else if ( CLOSINGS.includes( part ) )
        {
            depth-- ;

            if ( !OPENINGS.includes( parts[ rank - 1 ] ) )
            {
                newLine() ;
            }

            result += part ;
        }
        else if ( part === ',' )
        {
            result += part ;
            newLine() ;
        }
        else
        {
            result += part === ':' ? ': ' : part ;
        }
    }

    return result ;
} ;

export default indentJson ;
