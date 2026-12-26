/**
 * A small fake photo library, and what its filters read.
 *
 * @module demo/filters/photos
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import { ICONS } from '@/demo/icons/icons' ;

/**
 * The fake colours. Their names are in the locale.
 * @type {Object[]}
 */
export const COLOURS = [ { id : 'red' } , { id : 'green' } , { id : 'blue' } , { id : 'grey' } ] ;

/**
 * The fake statuses, with the colour of their badge.
 * @type {Object[]}
 */
export const STATUSES =
[
    { id : 'draft'     , color : '#94a3b8' } ,
    { id : 'review'    , color : '#fbbf24' } ,
    { id : 'published' , color : '#34d399' } ,
] ;

/**
 * The fake themes, with their colour and the address of their icon. One has no
 * icon : a dot takes its place.
 * @type {Object[]}
 */
export const THEMES =
[
    { id : 'city'   , color : '#7C3AED' , iconSrc : ICONS.building } ,
    { id : 'nature' , color : '#16A34A' , iconSrc : ICONS.tree } ,
    { id : 'sea'    , color : '#0284C7' , iconSrc : ICONS.anchor } ,
    { id : 'travel' , color : '#F97316' } ,
] ;

/** The theme of each subject, in the order of the locale. @type {string[]} */
const SUBJECT_THEMES = [ 'sea' , 'nature' , 'city' , 'nature' , 'sea' , 'travel' , 'travel' , 'city' ] ;

/**
 * The fake authors, searched on a fake server.
 * @type {Object[]}
 */
export const AUTHORS = [ 'Ada Lovelace' , 'Alan Turing' , 'Grace Hopper' , 'Hedy Lamarr' , 'Katherine Johnson' , 'Margaret Hamilton' ]
    .map( ( name , index ) => ( { _key : String( index + 1 ) , name } ) ) ;

/**
 * How many subjects the names are made from : the locale has as many.
 * @type {number}
 */
const SUBJECTS = 8 ;

/**
 * The widths, in pixels.
 * @type {number[]}
 */
const WIDTHS = [ 800 , 1600 , 2400 , 4000 , 6000 ] ;

/**
 * The photos : no random number, the server and the browser have to agree.
 * @type {Object[]}
 */
export const PHOTOS = Array.from( { length : 24 } , ( _ , index ) => (
{
    id        : `p${ index + 1 }` ,
    author    : AUTHORS[ ( index * 5 + Math.floor( index / 6 ) ) % AUTHORS.length ]._key ,
    colour    : COLOURS[ index * 3 % COLOURS.length ].id ,
    day       : `2026-${ String( index % 12 + 1 ).padStart( 2 , '0' ) }-${ String( index + 3 ).padStart( 2 , '0' ) }` ,
    favourite : index % 7 < 2 ,
    number    : Math.floor( index / SUBJECTS ) + 1 ,
    rating    : index % 5 + 1 ,
    status    : STATUSES[ ( index * 2 + Math.floor( index / 4 ) ) % STATUSES.length ].id ,
    subject   : index % SUBJECTS ,
    theme     : SUBJECT_THEMES[ index % SUBJECTS ] ,
    width     : WIDTHS[ ( index * 7 + Math.floor( index / 3 ) ) % WIDTHS.length ] ,
} ) ) ;

/**
 * The usual order.
 * @type {string}
 */
export const RECENT = 'recent' ;

/**
 * The name of a photo.
 *
 * @param {Object} photo
 * @param {Object} texts - The locale of the library.
 * @returns {string}
 */
export const namePhoto = ( { number , subject } , texts ) => format( texts.name , texts.subjects[ subject ] , number ) ;

/**
 * How each sort compares two photos.
 * @type {Object<string, Function>}
 */
const COMPARE =
{
    name   : ( a , b , texts ) => namePhoto( a , texts ).localeCompare( namePhoto( b , texts ) ) ,
    oldest : ( a , b ) => a.day.localeCompare( b.day ) ,
    recent : ( a , b ) => b.day.localeCompare( a.day ) ,
} ;

/**
 * The photos a set of values leaves, in the chosen order.
 *
 * @param {Object} values - One entry by criterion ; an absent one filters nothing.
 * @param {Object} texts  - The locale of the library, for the sort by name.
 * @returns {Object[]}
 */
export const findPhotos = ( { author , colour , favourite , period , rating , size , sort , status , theme } , texts ) => PHOTOS
    .filter( photo =>
        ( !author || photo.author === author.id ) &&
        ( !colour || photo.colour === colour ) &&
        ( !favourite || photo.favourite ) &&
        ( !period?.from || photo.day >= period.from ) &&
        ( !period?.to || photo.day <= period.to ) &&
        ( !rating || photo.rating >= rating ) &&
        photo.width >= ( size?.width?.min ?? 0 ) &&
        photo.width <= ( size?.width?.max ?? Number.POSITIVE_INFINITY ) &&
        ( !status?.length || status.includes( photo.status ) ) &&
        ( !theme?.length || theme.includes( photo.theme ) ) )
    .sort( ( a , b ) => ( COMPARE[ sort ] ?? COMPARE[ RECENT ] )( a , b , texts ) ) ;
