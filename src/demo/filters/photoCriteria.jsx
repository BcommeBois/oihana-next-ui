/**
 * The criteria of the photo library, one of each type, as `FilterBar` takes
 * them.
 *
 * @module demo/filters/photoCriteria
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdAspectRatio , MdCategory , MdEvent , MdFlag , MdNorth , MdPalette , MdPerson , MdSortByAlpha , MdSouth , MdStar , MdSwapVert , MdThumbUp } from 'react-icons/md' ;

import { CHOICE , CHOICES , CUSTOM , MENU , PERIOD , RANGE , REMOTE , TOGGLE } from '@/helpers/filters/filterTypes' ;

import PhotoRatingPanel from './PhotoRatingPanel' ;

import { AUTHORS , COLOURS , PHOTOS , RECENT , STATUSES , THEMES } from './photos' ;

/**
 * How long the fake server takes, in milliseconds.
 * @type {number}
 */
const LATENCY = 300 ;

/**
 * Searches the authors, as a server would.
 *
 * @param {Object} query
 * @returns {Promise<{ result : Object[] , total : number }>}
 */
const findAuthors = async ( { limit , offset , search } ) =>
{
    await new Promise( resolve => setTimeout( resolve , LATENCY ) ) ;

    const matching = AUTHORS.filter( author => author.name.toLowerCase().includes( search.trim().toLowerCase() ) ) ;

    return { result : matching.slice( offset , offset + limit ) , total : matching.length } ;
} ;

/**
 * The same options, with the number of photos that carry each.
 *
 * @param {Object[]} options
 * @param {string}   key
 * @returns {Object[]}
 */
const counted = ( options , key ) => options.map( option => ( { ...option , count : PHOTOS.filter( photo => photo[ key ] === option.id ).length } ) ) ;

const SORTS =
[
    { id : RECENT   , icon : MdSouth } ,
    { id : 'oldest' , icon : MdNorth } ,
    { id : 'name'   , icon : MdSortByAlpha } ,
] ;

const COLOUR_OPTIONS = counted( COLOURS , 'colour' ) ;
const STATUS_OPTIONS = counted( STATUSES , 'status' ) ;
const THEME_OPTIONS  = counted( THEMES , 'theme' ) ;

const FIELDS = [ { id : 'width' , unit : 'px' , max : 6000 , step : 100 } ] ;

/**
 * The same options, with their names.
 *
 * @param {Object[]} options
 * @param {Object}   names
 * @returns {Object[]}
 */
const named = ( options , names ) => options.map( option => ( { ...option , name : names[ option.id ] } ) ) ;

/**
 * The ids of the criteria.
 * @type {string[]}
 */
export const PHOTO_CRITERIA = [ 'period' , 'author' , 'theme' , 'status' , 'colour' , 'size' , 'rating' , 'favourite' , 'sort' ] ;

/**
 * @param {Object} values - What is applied, by criterion.
 * @param {Object} texts  - The locale of the library.
 * @returns {import('@/components/filters/FilterBar').FilterBarFilter[]}
 */
const photoCriteria = ( values , texts ) =>
[
    { id : 'period'    , type : PERIOD  , icon : MdEvent } ,
    { id : 'author'    , type : REMOTE  , icon : MdPerson      , loader : findAuthors } ,
    { id : 'theme'     , type : CHOICES , icon : MdCategory    , options : named( THEME_OPTIONS , texts.themes ) , panelProps : { panelHeight : 300 , showSearch : false } } ,
    { id : 'status'    , type : CHOICES , icon : MdFlag        , options : named( STATUS_OPTIONS , texts.statuses ) , panelProps : { panelHeight : 260 , showSearch : false } } ,
    { id : 'colour'    , type : CHOICE  , icon : MdPalette     , options : named( COLOUR_OPTIONS , texts.colours ) , panelProps : { panelHeight : 240 , showSearch : false } } ,
    { id : 'size'      , type : RANGE   , icon : MdAspectRatio , fields : FIELDS } ,
    { id : 'rating'    , type : CUSTOM  , icon : MdThumbUp     , chips : value => [ { id : String( value ) , label : format( texts.rating.chip , value ) } ] , renderPanel : panel => <PhotoRatingPanel { ...panel } /> } ,
    { id : 'favourite' , type : TOGGLE  , icon : MdStar } ,
    { id : 'sort'      , type : MENU    , icon : MdSwapVert    , options : named( SORTS , texts.sorts ) , defaultValue : RECENT , counted : false } ,
]
.map( filter => ( { ...filter , label : texts.criteria[ filter.id ] , value : values[ filter.id ] } ) ) ;

export default photoCriteria ;
