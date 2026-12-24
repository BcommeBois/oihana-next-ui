import formatFileSize  from '../files/formatFileSize' ;
import formatDate      from '../date/formatDate' ;
import formatMediaTime from '../players/formatMediaTime' ;
import formatNumber    from '../numbers/formatNumber' ;

import mediaKind , { MEDIA_KINDS } from '../files/mediaKind' ;

import fileFormat from './fileFormat' ;

/**
 * What can be said of a file.
 *
 * @type {Readonly<Object<string, string>>}
 */
export const MEDIA_FIELDS = Object.freeze(
{
    AUTHOR      : 'author' ,
    CAMERA      : 'camera' ,
    CAPTION     : 'caption' ,
    COPYRIGHT   : 'copyright' ,
    CREATED     : 'created' ,
    DESCRIPTION : 'description' ,
    DIMENSIONS  : 'dimensions' ,
    DURATION    : 'duration' ,
    KEYWORDS    : 'keywords' ,
    LOCATION    : 'contentLocation' ,
    MODIFIED    : 'modified' ,
    PAGES       : 'pages' ,
    SIZE        : 'size' ,
    TAKEN       : 'dateCreated' ,
    TITLE       : 'title' ,
    TYPE        : 'type' ,
} ) ;

const { AUTHOR , CAMERA , CAPTION , COPYRIGHT , CREATED , DESCRIPTION , DIMENSIONS , DURATION , KEYWORDS , LOCATION , MODIFIED , PAGES , SIZE , TAKEN , TITLE , TYPE } = MEDIA_FIELDS ;

/**
 * What is said of each kind of file, in this order, when the host does not
 * choose. **Where a photo was taken is never among them** : ask for it.
 *
 * @type {Readonly<Object<string, string[]>>}
 */
export const DEFAULT_MEDIA_FIELDS = Object.freeze(
{
    [ MEDIA_KINDS.AUDIO ] : [ DESCRIPTION , KEYWORDS , TYPE , DURATION , SIZE , AUTHOR , CREATED , MODIFIED ] ,
    [ MEDIA_KINDS.EMBED ] : [ DESCRIPTION , KEYWORDS , DURATION , AUTHOR , CREATED , MODIFIED ] ,
    [ MEDIA_KINDS.FILE  ] : [ DESCRIPTION , KEYWORDS , TYPE , SIZE , AUTHOR , CREATED , MODIFIED ] ,
    [ MEDIA_KINDS.IMAGE ] : [ DESCRIPTION , KEYWORDS , TYPE , DIMENSIONS , SIZE , TAKEN , CAMERA , AUTHOR , COPYRIGHT , CREATED , MODIFIED ] ,
    [ MEDIA_KINDS.PDF   ] : [ DESCRIPTION , KEYWORDS , TYPE , PAGES , SIZE , AUTHOR , CREATED , MODIFIED ] ,
    [ MEDIA_KINDS.TEXT  ] : [ DESCRIPTION , KEYWORDS , TYPE , SIZE , AUTHOR , CREATED , MODIFIED ] ,
    [ MEDIA_KINDS.VIDEO ] : [ DESCRIPTION , KEYWORDS , TYPE , DURATION , DIMENSIONS , SIZE , AUTHOR , CREATED , MODIFIED ] ,
} ) ;

const LABELS = Object.freeze(
{
    [ AUTHOR      ] : 'Author' ,
    [ CAMERA      ] : 'Camera' ,
    [ CAPTION     ] : 'Caption' ,
    [ COPYRIGHT   ] : 'Copyright' ,
    [ CREATED     ] : 'Added on' ,
    [ DESCRIPTION ] : 'Description' ,
    [ DIMENSIONS  ] : 'Dimensions' ,
    [ DURATION    ] : 'Duration' ,
    [ KEYWORDS    ] : 'Keywords' ,
    [ LOCATION    ] : 'Position' ,
    [ MODIFIED    ] : 'Changed on' ,
    [ PAGES       ] : 'Pages' ,
    [ SIZE        ] : 'Size' ,
    [ TAKEN       ] : 'Taken on' ,
    [ TITLE       ] : 'Name' ,
    [ TYPE        ] : 'Type' ,
} ) ;

/**
 * A day without its hour.
 * @type {RegExp}
 */
const DAY = /^\d{4}-\d{2}-\d{2}$/ ;

const DATE_PATTERNS = Object.freeze( { DAY : 'LL' , INSTANT : 'LLL' } ) ;

/**
 * The decimals of a position : about a metre.
 * @type {number}
 */
const POSITION_DIGITS = 5 ;

/**
 * How each field is written. Those that are not here are texts.
 *
 * @type {Object<string, function(*, Object, Object): *>}
 */
const WRITERS =
{
    [ CREATED    ] : ( value , _ , { dateOf } ) => dateOf( value ) ,
    [ DIMENSIONS ] : ( _ , { height , width } ) => ( width > 0 && height > 0 ? `${ width } × ${ height }` : null ) ,
    [ DURATION   ] : value => ( Number.isFinite( value ) ? formatMediaTime( value ) : null ) ,
    [ KEYWORDS   ] : value => ( Array.isArray( value ) ? value.join( ', ' ) : value ) ,
    [ LOCATION   ] : value => ( Number.isFinite( value?.latitude ) && Number.isFinite( value?.longitude ) ? `${ value.latitude.toFixed( POSITION_DIGITS ) }, ${ value.longitude.toFixed( POSITION_DIGITS ) }` : null ) ,
    [ MODIFIED   ] : ( value , _ , { dateOf } ) => dateOf( value ) ,
    [ PAGES      ] : ( value , _ , { locale } ) => ( value > 0 ? formatNumber( value , locale ) : null ) ,
    [ SIZE       ] : ( value , _ , { locale } ) => ( Number.isFinite( value ) ? formatFileSize( value , locale ) : null ) ,
    [ TAKEN      ] : ( value , _ , { dateOf } ) => dateOf( value ) ,
    [ TYPE       ] : ( value , { fileName , title } ) => fileFormat( value , fileName ?? title ) ,
} ;

/**
 * What is known of a file, as the rows of a {@link module:components/tables/FieldTable} :
 * one per field, and none for what is not known.
 *
 * @module helpers/media/mediaRows
 *
 * @param {?import('../../components/media/MediaViewer').MediaViewerItem} item - A schema.org media goes through {@link module:helpers/media/fromSchema} first.
 * @param {Object} [options]
 * @param {Array<string|{ key : string , label : React.ReactNode , value : Function }>} [options.fields] - Those of {@link MEDIA_FIELDS}, or your own, whose `value` is `( item ) => node`. By default, those of its kind.
 * @param {Function} [options.formatDate] - The one of {@link module:hooks/useDateFormat}.
 * @param {Object<string, string>} [options.labels] - By field ; in English otherwise.
 * @param {string} [options.locale] - A BCP 47 tag.
 * @returns {Array<{ key : string , label : React.ReactNode , value : React.ReactNode }>}
 *
 * @example
 * ```js
 * mediaRows( { size : 482113 , type : 'image/jpeg' } , { locale : 'en-US' } ) ;
 * // [ { key : 'type' , label : 'Type' , value : 'JPEG' } , { key : 'size' , label : 'Size' , value : '471 kB' } ]
 * ```
 */
const mediaRows = ( item , { fields , formatDate : write , labels = {} , locale } = {} ) =>
{
    if ( !item )
    {
        return [] ;
    }

    const dateOf = value =>
    {
        const options = { pattern : DAY.test( value ) ? DATE_PATTERNS.DAY : DATE_PATTERNS.INSTANT } ;

        return write ? write( value , options ) : formatDate( value , locale?.split( '-' )[ 0 ] , options ) ;
    } ;

    return ( fields ?? DEFAULT_MEDIA_FIELDS[ mediaKind( item ) ] ?? DEFAULT_MEDIA_FIELDS[ MEDIA_KINDS.FILE ] ).map( field =>
    {
        if ( typeof field === 'object' && field !== null )
        {
            return { key : field.key , label : field.label , value : field.value?.( item ) } ;
        }

        const value = item[ field ] ;

        return { key : field , label : labels[ field ] ?? LABELS[ field ] ?? field , value : WRITERS[ field ] ? WRITERS[ field ]( value , item , { dateOf , locale } ) : value } ;
    } )
    .filter( ( { value } ) => value !== null && value !== undefined && value !== '' ) ;
} ;

export default mediaRows ;
