/**
 * How a text is shown.
 *
 * @type {Readonly<{ CSV : string , JSON : string , MARKDOWN : string , TEXT : string }>}
 */
export const TEXT_FORMATS = Object.freeze(
{
    CSV      : 'csv' ,
    JSON     : 'json' ,
    MARKDOWN : 'markdown' ,
    TEXT     : 'text' ,
} ) ;

const { CSV , JSON : JSON_FORMAT , MARKDOWN , TEXT } = TEXT_FORMATS ;

/**
 * The format each extension tells. That of a web page tells a text : its code is
 * shown, never the page.
 *
 * @type {Readonly<Object<string, string>>}
 */
export const TEXT_EXTENSIONS = Object.freeze(
{
    conf     : TEXT ,
    css      : TEXT ,
    csv      : CSV ,
    geojson  : JSON_FORMAT ,
    htm      : TEXT ,
    html     : TEXT ,
    ini      : TEXT ,
    js       : TEXT ,
    json     : JSON_FORMAT ,
    log      : TEXT ,
    markdown : MARKDOWN ,
    md       : MARKDOWN ,
    srt      : TEXT ,
    tsv      : CSV ,
    txt      : TEXT ,
    vtt      : TEXT ,
    xml      : TEXT ,
    yaml     : TEXT ,
    yml      : TEXT ,
} ) ;

const TYPES = Object.freeze(
{
    'application/csv'           : CSV ,
    'application/javascript'    : TEXT ,
    'application/json'          : JSON_FORMAT ,
    'application/x-yaml'        : TEXT ,
    'application/xml'           : TEXT ,
    'application/yaml'          : TEXT ,
    'text/csv'                  : CSV ,
    'text/json'                 : JSON_FORMAT ,
    'text/markdown'             : MARKDOWN ,
    'text/tab-separated-values' : CSV ,
    'text/x-markdown'           : MARKDOWN ,
} ) ;

const FAMILY = 'text/' ;

const JSON_SUFFIX = '+json' ;

/**
 * The types that do not say which text : a server that reads the content of a
 * file cannot tell a Markdown from a note. Nor does the one it gives when it
 * does not know.
 * @type {ReadonlyArray<string>}
 */
const VAGUE_TYPES = Object.freeze( [ '' , 'application/octet-stream' , 'text/plain' ] ) ;

const PLAIN_TYPE = 'text/plain' ;

const EXTENSION = /\.([a-z0-9]+)$/i ;

/**
 * The format the end of a name tells, its address stripped of what follows the path.
 *
 * @param {*} name
 * @returns {?string}
 */
const formatOfName = name =>
{
    const extension = typeof name === 'string' ? EXTENSION.exec( name.split( /[?#]/ )[ 0 ] )?.[ 1 ].toLowerCase() : null ;

    return extension && Object.hasOwn( TEXT_EXTENSIONS , extension ) ? TEXT_EXTENSIONS[ extension ] : null ;
} ;

/**
 * How a text is shown : its MIME `type`, else the extension of its name or of
 * its address — `text/plain` included, which is said of a Markdown too.
 *
 * @module helpers/files/textFormat
 *
 * @param {?Object} file
 * @param {string} [file.fileName]
 * @param {string} [file.src]
 * @param {string} [file.type]
 * @returns {?string} One of {@link TEXT_FORMATS} ; `null` for a file that is not a text.
 *
 * @example
 * ```js
 * textFormat( { type : 'text/csv' } ) ;                            // 'csv'
 * textFormat( { fileName : 'notes.md' , type : 'text/plain' } ) ; // 'markdown'
 * textFormat( { type : 'application/zip' } ) ;                     // null
 * ```
 */
const textFormat = file =>
{
    const type = String( file?.type ?? '' ).split( ';' )[ 0 ].trim().toLowerCase() ;

    if ( VAGUE_TYPES.includes( type ) )
    {
        return formatOfName( file?.fileName ) ?? formatOfName( file?.src ) ?? ( type === PLAIN_TYPE ? TEXT : null ) ;
    }

    if ( Object.hasOwn( TYPES , type ) )
    {
        return TYPES[ type ] ;
    }

    if ( type.endsWith( JSON_SUFFIX ) )
    {
        return JSON_FORMAT ;
    }

    return type.startsWith( FAMILY ) ? TEXT : null ;
} ;

export default textFormat ;
