/**
 * The file name a `Content-Disposition` header gives : `filename*` first
 * (RFC 5987, `UTF-8''R%C3%A9sum%C3%A9.pdf`, which carries accents), then
 * `filename` (quoted or not). `null` when the header names none.
 *
 * Pure module.
 *
 * @module helpers/net/dispositionFileName
 *
 * @param {?string} header - The value of the header.
 * @returns {?string}
 *
 * @example
 * ```js
 * dispositionFileName( "inline; filename=\"Resume.pdf\"; filename*=UTF-8''R%C3%A9sum%C3%A9.pdf" ) ; // 'Résumé.pdf'
 * dispositionFileName( 'attachment; filename=notes.txt' ) ;                                         // 'notes.txt'
 * dispositionFileName( 'inline' ) ;                                                                 // null
 * ```
 */
const dispositionFileName = header =>
{
    if ( typeof header !== 'string' || header.length === 0 )
    {
        return null ;
    }

    const extended = header.match( /filename\*\s*=\s*([^']*)'[^']*'([^;]+)/i ) ;

    if ( extended )
    {
        try
        {
            const name = decodeURIComponent( extended[ 2 ].trim().replace( /^"|"$/g , '' ) ) ;

            if ( name.length > 0 )
            {
                return name ;
            }
        }
        catch
        {
            // A malformed escape : the plain `filename` is read instead.
        }
    }

    const plain = header.match( /filename\s*=\s*("([^"]*)"|[^;]+)/i ) ;

    if ( !plain )
    {
        return null ;
    }

    const name = ( plain[ 2 ] ?? plain[ 1 ] ).trim() ;

    return name.length > 0 ? name : null ;
} ;

export default dispositionFileName ;
