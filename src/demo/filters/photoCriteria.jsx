/**
 * The criteria of the photo library, one of each type, as `FilterBar` takes
 * them.
 *
 * @module demo/filters/photoCriteria
 */

import { MdAspectRatio , MdEvent , MdFlag , MdNorth , MdPalette , MdPerson , MdSortByAlpha , MdSouth , MdStar , MdSwapVert , MdThumbUp } from 'react-icons/md' ;

import { CHOICE , CHOICES , CUSTOM , MENU , PERIOD , RANGE , REMOTE , TOGGLE } from '@/helpers/filters/filterTypes' ;

import PhotoRatingPanel from './PhotoRatingPanel' ;

import { AUTHORS , COLOURS , PHOTOS , RECENT , STATUSES } from './photos' ;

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
    { id : RECENT   , name : 'Plus récentes' , icon : MdSouth } ,
    { id : 'oldest' , name : 'Plus anciennes' , icon : MdNorth } ,
    { id : 'name'   , name : 'Par nom'        , icon : MdSortByAlpha } ,
] ;

const COLOUR_OPTIONS = counted( COLOURS , 'colour' ) ;
const STATUS_OPTIONS = counted( STATUSES , 'status' ) ;

const FIELDS = [ { id : 'width' , unit : 'px' , max : 6000 , step : 100 } ] ;

/**
 * @param {Object} values - What is applied, by criterion.
 * @returns {import('@/components/filters/FilterBar').FilterBarFilter[]}
 */
const photoCriteria = values =>
[
    { id : 'period'    , type : PERIOD  , label : 'Date'    , icon : MdEvent } ,
    { id : 'author'    , type : REMOTE  , label : 'Auteur'  , icon : MdPerson      , loader : findAuthors } ,
    { id : 'status'    , type : CHOICES , label : 'Statut'  , icon : MdFlag        , options : STATUS_OPTIONS , panelProps : { panelHeight : 260 , showSearch : false } } ,
    { id : 'colour'    , type : CHOICE  , label : 'Couleur' , icon : MdPalette     , options : COLOUR_OPTIONS , panelProps : { panelHeight : 240 , showSearch : false } } ,
    { id : 'size'      , type : RANGE   , label : 'Largeur' , icon : MdAspectRatio , fields : FIELDS } ,
    { id : 'rating'    , type : CUSTOM  , label : 'Note'    , icon : MdThumbUp     , chips : value => [ { id : String( value ) , label : `Note ≥ ${ value }` } ] , renderPanel : panel => <PhotoRatingPanel { ...panel } /> } ,
    { id : 'favourite' , type : TOGGLE  , label : 'Favoris' , icon : MdStar } ,
    { id : 'sort'      , type : MENU    , label : 'Trier'   , icon : MdSwapVert    , options : SORTS , defaultValue : RECENT , counted : false } ,
]
.map( filter => ( { ...filter , value : values[ filter.id ] } ) ) ;

export default photoCriteria ;
