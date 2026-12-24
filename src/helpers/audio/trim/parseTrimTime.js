const PARTS = /^(?:(?:(\d+):)?(\d+):)?(\d+(?:[.,]\d*)?)$/ ;

/**
 * A moment typed by a reader, in seconds : `3`, `3.2`, `3,2`, `1:03.2`, `1:02:03`.
 *
 * @module helpers/audio/trim/parseTrimTime
 *
 * @param {string} text
 * @returns {?number} `null` when it is not one.
 *
 * @example
 * ```js
 * parseTrimTime( '1:03,2' ) ; // 63.2
 * ```
 */
const parseTrimTime = text =>
{
    const found = PARTS.exec( String( text ).trim() ) ;

    if ( !found )
    {
        return null ;
    }

    const [ , hours = 0 , minutes = 0 , seconds ] = found ;

    return Number( hours ) * 3600 + Number( minutes ) * 60 + Number( seconds.replace( ',' , '.' ) ) ;
} ;

export default parseTrimTime ;
