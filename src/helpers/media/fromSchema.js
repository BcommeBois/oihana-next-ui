/**
 * Reads a schema.org media — `ImageObject`, `VideoObject`, `AudioObject`,
 * `MediaObject`, or a class of your own — into a file of the viewer.
 *
 * ### It reads properties, never `@type`
 *
 * Same rule as the scheduler's adapter and the maps' : `encodingFormat` says
 * what shows the file, whatever the object calls itself. A new class on the
 * server costs nothing here.
 *
 * ### The copies of an image come first
 *
 * `thumbnail` may hold the copies of an image, and the original be kept from
 * most readers : the largest copy is shown, `contentUrl` when there is none.
 * `prefer : 'original'` inverts it. All of them are in `copies`, the largest
 * first, for whoever shows the image small.
 *
 * ### It never throws
 *
 * What is missing or nonsensical is left out. A media without an address, or one
 * said not `viewable`, has no viewer : its name and its facts only. The second
 * keeps its address, to be downloaded.
 *
 * ### A media of another site
 *
 * `nature : 'embedded'` : the player of a service, found from its `embedUrl` by
 * {@link module:helpers/players/readEmbed}. It has a `url` and no `src`, since there
 * is no file. For a service that is not known, only its name and a link to it.
 *
 * @module helpers/media/fromSchema
 */

import personName from '../../core/schema/personName' ;
import textOf     from '../../core/schema/textOf' ;

import mediaKind , { MEDIA_KINDS } from '../files/mediaKind' ;

import readPoint     from '../geo/fromSchema' ;
import readEmbed     from '../players/readEmbed' ;
import parseDuration from '../schedule/parseDuration' ;

/**
 * Which file of an image is shown.
 * @type {Readonly<{ COPY : string , ORIGINAL : string }>}
 */
export const IMAGE_FILES = Object.freeze( { COPY : 'copy' , ORIGINAL : 'original' } ) ;

/**
 * The `nature` of a media played by another site.
 * @type {string}
 */
const EMBEDDED = 'embedded' ;

const MILLISECONDS = 1000 ;

/**
 * One value or several, as a list without holes.
 *
 * @param {*} value
 * @returns {Array}
 */
const listOf = value => ( Array.isArray( value ) ? value : [ value ] ).filter( entry => entry !== null && entry !== undefined && entry !== '' ) ;

/**
 * A positive number, given as such or as text.
 *
 * @param {*} value
 * @returns {number|undefined}
 */
const numberOf = value =>
{
    const number = typeof value === 'string' && value.trim() !== '' ? Number( value ) : value ;

    return Number.isFinite( number ) && number >= 0 ? number : undefined ;
} ;

/**
 * A text, `undefined` when there is none.
 *
 * @param {*} value
 * @returns {string|undefined}
 */
const wordsOf = value => textOf( value ) || undefined ;

/**
 * A length in seconds. A bare number is one already : it is what a media tag
 * and a probe give.
 *
 * @param {*} value - `90`, `'90'`, `'PT1M30S'`, a `Duration` or a `QuantitativeValue`.
 * @returns {number|undefined}
 */
const secondsOf = value =>
{
    const seconds = numberOf( value ) ;

    if ( seconds !== undefined )
    {
        return seconds ;
    }

    const length = value && typeof value !== 'number' ? parseDuration( value ) : null ;

    return length === null ? undefined : length / MILLISECONDS ;
} ;

/**
 * The names of people and organizations, or texts, in one line.
 *
 * @param {*} value
 * @returns {string|undefined}
 */
const namesOf = value => listOf( value ).map( entry => textOf( entry ) || personName( entry ) ).filter( Boolean ).join( ', ' ) || undefined ;

/**
 * The keywords, a list or one text with commas.
 *
 * @param {*} value
 * @returns {string[]|undefined}
 */
const keywordsOf = value =>
{
    const words = listOf( typeof value === 'string' ? value.split( ',' ) : value ).map( word => textOf( word ) || textOf( word?.name ) ).filter( Boolean ) ;

    return words.length > 0 ? words : undefined ;
} ;

/**
 * What a photo tells of itself, by name.
 *
 * @param {*} exif - `PropertyValue`s, `{ name , value }`.
 * @returns {Object<string, string>}
 */
const exifOf = exif => Object.fromEntries( listOf( exif )
    .filter( entry => typeof entry === 'object' && entry.name )
    .map( ( { name , value } ) => [ name , String( value ?? '' ).trim() ] ) ) ;

/**
 * The camera, its maker said once : many models begin with it.
 *
 * @param {Object} exif
 * @returns {string|undefined}
 */
const cameraOf = ( { make = '' , model = '' } ) =>
    ( model.toLowerCase().startsWith( make.toLowerCase() ) ? model : `${ make } ${ model }` ).trim() || undefined ;

/**
 * The copies of an image, the largest first.
 *
 * @param {*} thumbnail - An address, an image, or the list of the copies.
 * @returns {Array<{ height : (number|undefined) , url : string , width : (number|undefined) }>}
 */
const copiesOf = thumbnail => listOf( thumbnail )
    .map( copy => ( typeof copy === 'string'
        ? { url : copy }
        : { height : numberOf( copy.height ) , url : wordsOf( copy.contentUrl ) ?? wordsOf( copy.url ) , width : numberOf( copy.width ) } ) )
    .filter( ( { url } ) => url )
    .sort( ( a , b ) => ( b.width ?? 0 ) * ( b.height ?? 0 ) - ( a.width ?? 0 ) * ( a.height ?? 0 ) ) ;

/**
 * The captions of a video, as files.
 *
 * @param {*} files - schema.org has them in `caption`, next to its texts.
 * @param {Function} addressOf
 * @returns {Object[]|undefined}
 */
const tracksOf = ( files , addressOf ) =>
{
    const tracks = listOf( files )
        .filter( file => typeof file === 'object' && wordsOf( file.contentUrl ) )
        .map( file =>
        {
            const srcLang = wordsOf( file.inLanguage ) ?? wordsOf( file.inLanguage?.alternateName ) ;

            return { label : wordsOf( file.name ) ?? srcLang , src : addressOf( file.contentUrl ) , srcLang } ;
        } ) ;

    return tracks.length > 0 ? tracks : undefined ;
} ;

/**
 * What names a media : the key of a store, else what schema.org has for it.
 *
 * @param {Object} media
 * @returns {string|number|undefined}
 */
const idOf = ( { _key , id , identifier , url } ) => [ _key , identifier , id , url ].find( value => ( typeof value === 'string' && value !== '' ) || typeof value === 'number' ) ;

/**
 * Reads a schema.org media into a file of {@link module:components/media/MediaViewer}.
 *
 * @param {?Object} media
 * @param {Object} [options]
 * @param {Function} [options.addressOf] - `( url , media ) => string`, the address the page asks for : a tag sends no token, an application often has a relay of its own.
 * @param {'copy'|'original'} [options.prefer='copy'] - Which file of an image is shown : its largest copy, or `contentUrl`.
 * @param {ReadonlyArray<import('../players/embedServices').EmbedService>} [options.services] - The services whose player is known ; those of `EMBED_SERVICES` by default.
 * @returns {?import('../../components/media/MediaViewer').MediaViewerItem} The file, with the media untouched in `record` ; `null` for nothing.
 *
 * @example
 * ```js
 * fromSchema( { _key : '12' , contentUrl : '/12.mp4' , duration : 'PT1M30S' , encodingFormat : 'video/mp4' , name : 'The film' } ) ;
 * // { duration : 90 , id : '12' , src : '/12.mp4' , title : 'The film' , type : 'video/mp4' , record : … }
 * ```
 *
 * @example
 * ```js
 * // Something of your own on each file.
 * const items = medias.map( media => ( { ...fromSchema( media ) , resumeKey : `${ account }/${ media._key }` } ) ) ;
 * ```
 */
const fromSchema = ( media , { addressOf : relay , prefer = IMAGE_FILES.COPY , services } = {} ) =>
{
    if ( !media || typeof media !== 'object' )
    {
        return null ;
    }

    const addressOf = url => ( url && relay ? relay( url , media ) : url ) ;

    const original = wordsOf( media.contentUrl ) ;
    const copies   = copiesOf( media.thumbnail ) ;
    const copy     = copies[ 0 ]?.url ?? wordsOf( media.thumbnailUrl ) ;
    const name     = wordsOf( media.name ) ;
    const type     = wordsOf( media.encodingFormat ) ;

    const embedded = media.nature === EMBEDDED ;

    const kind  = mediaKind( { fileName : name , src : original ?? copy , type } ) ;
    const image = kind === MEDIA_KINDS.IMAGE && !embedded ;

    const viewable = media.viewable !== false ;

    const file  = image && viewable && prefer !== IMAGE_FILES.ORIGINAL ? copy ?? original : original ?? ( image ? copy : undefined ) ;
    const shown = !!file && viewable && !embedded ;

    const url    = embedded && viewable ? wordsOf( media.embedUrl ) : undefined ;
    const played = readEmbed( url , { services } ) !== null ;

    const exif  = exifOf( media.exifData ) ;
    const point = readPoint( media.contentLocation ) ;

    return {
        alt             : wordsOf( media.alternateName ) ,
        author          : exif.author || namesOf( media.author ) ,
        camera          : cameraOf( exif ) ,
        caption         : wordsOf( media.caption ) ,
        contentLocation : point ? { latitude : point.latitude , longitude : point.longitude } : undefined ,
        copies          : copies.length > 0 && ( viewable || !image ) ? copies.map( ( { height , url : address , width } ) => ( { height , src : addressOf( address ) , width } ) ) : undefined ,
        copyright       : exif.copyright || namesOf( media.copyrightHolder ) ,
        created         : media.created ?? media.uploadDate ?? undefined ,
        dateCreated     : media.dateCreated ?? undefined ,
        description     : wordsOf( media.description ) ,
        duration        : secondsOf( media.duration ) ,
        fileName        : name ,
        height          : numberOf( media.height ) ,
        id              : idOf( media ) ,
        keywords        : keywordsOf( media.keywords ) ,
        kind            : played ? MEDIA_KINDS.EMBED : shown ? kind : MEDIA_KINDS.FILE ,
        modified        : media.modified ?? media.dateModified ?? undefined ,
        pages           : numberOf( media.numberOfPages ) ,
        peaks           : Array.isArray( media.peaks ) ? media.peaks : undefined ,
        poster          : image ? undefined : addressOf( copy ) ,
        record          : media ,
        size            : numberOf( media.contentSize ) ,
        src             : embedded ? undefined : addressOf( file ) ,
        title           : name ,
        tracks          : tracksOf( media.subtitles , addressOf ) ?? tracksOf( media.caption , addressOf ) ,
        type ,
        url ,
        width           : numberOf( media.width ) ,
    } ;
} ;

export default fromSchema ;
