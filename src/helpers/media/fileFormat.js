/**
 * The short names of the types whose own name is not the one people know.
 * @type {Readonly<Object<string, string>>}
 */
const NAMES = Object.freeze(
{
    'application/geo+json'                                                      : 'JSON' ,
    'application/ld+json'                                                       : 'JSON' ,
    'application/msword'                                                        : 'DOC' ,
    'application/vnd.ms-excel'                                                  : 'XLS' ,
    'application/vnd.ms-powerpoint'                                             : 'PPT' ,
    'application/vnd.oasis.opendocument.presentation'                           : 'ODP' ,
    'application/vnd.oasis.opendocument.spreadsheet'                            : 'ODS' ,
    'application/vnd.oasis.opendocument.text'                                   : 'ODT' ,
    'application/vnd.openxmlformats-officedocument.presentationml.presentation' : 'PPTX' ,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'         : 'XLSX' ,
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'   : 'DOCX' ,
    'application/vnd.rar'                                                       : 'RAR' ,
    'application/x-7z-compressed'                                               : '7Z' ,
    'application/x-zip-compressed'                                              : 'ZIP' ,
    'audio/mp4'                                                                 : 'M4A' ,
    'audio/mpeg'                                                                : 'MP3' ,
    'text/markdown'                                                             : 'MD' ,
    'text/plain'                                                                : 'TXT' ,
    'text/tab-separated-values'                                                 : 'TSV' ,
    'video/matroska'                                                            : 'MKV' ,
    'video/quicktime'                                                           : 'MOV' ,
} ) ;

/**
 * The type a server gives when it does not know.
 * @type {string}
 */
const UNKNOWN_TYPE = 'application/octet-stream' ;

/**
 * The type said of any text : its name may tell more.
 * @type {string}
 */
const PLAIN_TYPE = 'text/plain' ;

/**
 * What a type may have before its name.
 * @type {RegExp}
 */
const PREFIX = /^(x-|vnd\.)/ ;

/**
 * The longest name still short.
 * @type {number}
 */
const SHORT = 5 ;

const EXTENSION = /\.([a-z0-9]{1,5})$/i ;

/**
 * The format of a file as a reader knows it : `JPEG`, `PDF`, `MOV`, `DOCX`.
 *
 * @module helpers/media/fileFormat
 *
 * @param {?string} type - Its MIME type.
 * @param {?string} [name] - Its name : its extension is read when the type says nothing short.
 * @returns {string} Empty when neither tells.
 *
 * @example
 * ```js
 * fileFormat( 'image/svg+xml' ) ;                     // 'SVG'
 * fileFormat( 'video/quicktime' ) ;                   // 'MOV'
 * fileFormat( 'application/octet-stream' , 'a.dwg' ) ; // 'DWG'
 * ```
 */
const fileFormat = ( type , name ) =>
{
    const known = String( type ?? '' ).split( ';' )[ 0 ].trim().toLowerCase() ;

    const extension = EXTENSION.exec( String( name ?? '' ) )?.[ 1 ].toUpperCase() ;

    if ( known === PLAIN_TYPE && extension )
    {
        return extension ;
    }

    if ( NAMES[ known ] )
    {
        return NAMES[ known ] ;
    }

    if ( known !== UNKNOWN_TYPE )
    {
        const own = ( known.split( '/' )[ 1 ] ?? '' ).replace( PREFIX , '' ).split( '+' )[ 0 ] ;

        if ( own !== '' && own.length <= SHORT )
        {
            return own.toUpperCase() ;
        }
    }

    return extension ?? '' ;
} ;

export default fileFormat ;
