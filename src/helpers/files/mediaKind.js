import readEmbed from '../players/readEmbed' ;

import textFormat , { TEXT_EXTENSIONS } from './textFormat' ;

/**
 * What a file is shown with.
 *
 * @type {Readonly<{ AUDIO : string , EMBED : string , FILE : string , IMAGE : string , PDF : string , TEXT : string , VIDEO : string }>}
 */
export const MEDIA_KINDS = Object.freeze(
{
    AUDIO : 'audio' ,
    EMBED : 'embed' ,
    FILE  : 'file' ,
    IMAGE : 'image' ,
    PDF   : 'pdf' ,
    TEXT  : 'text' ,
    VIDEO : 'video' ,
} ) ;

const { AUDIO , EMBED , FILE , IMAGE , PDF , TEXT , VIDEO } = MEDIA_KINDS ;

const PDF_TYPE = 'application/pdf' ;

/**
 * The type a server gives when it does not know.
 * @type {string}
 */
const UNKNOWN_TYPE = 'application/octet-stream' ;

/**
 * The families of MIME types that have a viewer.
 * @type {ReadonlyArray<string>}
 */
const FAMILIES = Object.freeze( [ AUDIO , IMAGE , VIDEO ] ) ;

/**
 * The extensions read when the type is not known.
 * @type {Readonly<Object<string, string[]>>}
 */
const EXTENSIONS = Object.freeze(
{
    [ AUDIO ] : [ 'aac' , 'flac' , 'm4a' , 'mp3' , 'oga' , 'ogg' , 'opus' , 'wav' ] ,
    [ IMAGE ] : [ 'avif' , 'bmp' , 'gif' , 'ico' , 'jpeg' , 'jpg' , 'png' , 'svg' , 'webp' ] ,
    [ PDF   ] : [ 'pdf' ] ,
    [ TEXT  ] : Object.keys( TEXT_EXTENSIONS ) ,
    [ VIDEO ] : [ 'm4v' , 'mkv' , 'mov' , 'mp4' , 'ogv' , 'webm' ] ,
} ) ;

const EXTENSION = /\.([a-z0-9]+)$/i ;

/**
 * The kind a name ends with, its address stripped of what follows the path.
 *
 * @param {*} name
 * @returns {?string}
 */
const kindOfName = name =>
{
    if ( typeof name !== 'string' )
    {
        return null ;
    }

    const extension = EXTENSION.exec( name.split( /[?#]/ )[ 0 ] )?.[ 1 ].toLowerCase() ;

    return Object.keys( EXTENSIONS ).find( kind => EXTENSIONS[ kind ].includes( extension ) ) ?? null ;
} ;

/**
 * What a file is shown with : its own `kind`, else its MIME `type`, else the
 * extension of its name or of its address. A type that is known decides, even
 * when it has no viewer : a name can lie. With a `url` and no file, it is the page
 * of a video or of a sound on another site.
 *
 * @module helpers/files/mediaKind
 *
 * @param {?Object} item
 * @param {string} [item.fileName]
 * @param {string} [item.kind] - One of {@link MEDIA_KINDS}, when the host knows better.
 * @param {string|Array<{ src : string , type : string }>} [item.src] - The first one decides in a list.
 * @param {string} [item.type]
 * @param {string} [item.url] - What {@link module:helpers/players/readEmbed} reads. Give the `kind` for a service of your own.
 * @returns {string} One of {@link MEDIA_KINDS} ; `file` when nothing here can show it.
 *
 * @example
 * ```js
 * mediaKind( { type : 'video/mp4' } ) ;       // 'video'
 * mediaKind( { src : '/plans/a.pdf?v=2' } ) ; // 'pdf'
 * mediaKind( { url : 'https://youtu.be/aqz-KE-bpKQ' } ) ; // 'embed'
 * mediaKind( { type : 'application/zip' } ) ; // 'file'
 * ```
 */
const mediaKind = item =>
{
    if ( !item )
    {
        return FILE ;
    }

    const { fileName , kind , src } = item ;

    if ( kind )
    {
        return kind ;
    }

    if ( item.url && !src && !item.source )
    {
        return readEmbed( item.url ) ? EMBED : FILE ;
    }

    const source = Array.isArray( src ) ? src[ 0 ] : { src } ;
    const type   = String( item.type ?? source?.type ?? '' ).split( ';' )[ 0 ].trim().toLowerCase() ;

    if ( type && type !== UNKNOWN_TYPE )
    {
        if ( type === PDF_TYPE )
        {
            return PDF ;
        }

        const [ family ] = type.split( '/' ) ;

        if ( FAMILIES.includes( family ) )
        {
            return family ;
        }

        return textFormat( { type } ) ? TEXT : FILE ;
    }

    return kindOfName( fileName ) ?? kindOfName( source?.src ) ?? FILE ;
} ;

export default mediaKind ;
