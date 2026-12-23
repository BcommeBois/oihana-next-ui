/**
 * A small fake photo library, and what its filters read.
 *
 * @module demo/filters/photos
 */

/**
 * The fake colours.
 * @type {Object[]}
 */
export const COLOURS =
[
    { id : 'red'   , name : 'Rouge' } ,
    { id : 'green' , name : 'Vert'  } ,
    { id : 'blue'  , name : 'Bleu'  } ,
    { id : 'grey'  , name : 'Gris'  } ,
] ;

/**
 * The fake statuses, with the colour of their badge.
 * @type {Object[]}
 */
export const STATUSES =
[
    { id : 'draft'     , name : 'Brouillon' , color : '#94a3b8' } ,
    { id : 'review'    , name : 'À valider' , color : '#fbbf24' } ,
    { id : 'published' , name : 'Publiée'   , color : '#34d399' } ,
] ;

/**
 * The fake authors, searched on a fake server.
 * @type {Object[]}
 */
export const AUTHORS = [ 'Ada Lovelace' , 'Alan Turing' , 'Grace Hopper' , 'Hedy Lamarr' , 'Katherine Johnson' , 'Margaret Hamilton' ]
    .map( ( name , index ) => ( { _key : String( index + 1 ) , name } ) ) ;

/**
 * The subjects the names are made from.
 * @type {string[]}
 */
const SUBJECTS = [ 'Le port' , 'La forêt' , 'Le marché' , 'La falaise' , 'Le phare' , 'La gare' , 'Le pont' , 'La place' ] ;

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
    name      : `${ SUBJECTS[ index % SUBJECTS.length ] } n° ${ Math.floor( index / SUBJECTS.length ) + 1 }` ,
    author    : AUTHORS[ ( index * 5 + Math.floor( index / 6 ) ) % AUTHORS.length ]._key ,
    colour    : COLOURS[ index * 3 % COLOURS.length ].id ,
    day       : `2026-${ String( index % 12 + 1 ).padStart( 2 , '0' ) }-${ String( index + 3 ).padStart( 2 , '0' ) }` ,
    favourite : index % 7 < 2 ,
    rating    : index % 5 + 1 ,
    status    : STATUSES[ ( index * 2 + Math.floor( index / 4 ) ) % STATUSES.length ].id ,
    width     : WIDTHS[ ( index * 7 + Math.floor( index / 3 ) ) % WIDTHS.length ] ,
} ) ) ;

/**
 * The usual order.
 * @type {string}
 */
export const RECENT = 'recent' ;

/**
 * How each sort compares two photos.
 * @type {Object<string, Function>}
 */
const COMPARE =
{
    name   : ( a , b ) => a.name.localeCompare( b.name , 'fr' ) ,
    oldest : ( a , b ) => a.day.localeCompare( b.day ) ,
    recent : ( a , b ) => b.day.localeCompare( a.day ) ,
} ;

/**
 * The photos a set of values leaves, in the chosen order.
 *
 * @param {Object} values - One entry by criterion ; an absent one filters nothing.
 * @returns {Object[]}
 */
export const findPhotos = ( { author , colour , favourite , period , rating , size , sort , status } ) => PHOTOS
    .filter( photo =>
        ( !author || photo.author === author.id ) &&
        ( !colour || photo.colour === colour ) &&
        ( !favourite || photo.favourite ) &&
        ( !period?.from || photo.day >= period.from ) &&
        ( !period?.to || photo.day <= period.to ) &&
        ( !rating || photo.rating >= rating ) &&
        photo.width >= ( size?.width?.min ?? 0 ) &&
        photo.width <= ( size?.width?.max ?? Number.POSITIVE_INFINITY ) &&
        ( !status?.length || status.includes( photo.status ) ) )
    .sort( COMPARE[ sort ] ?? COMPARE[ RECENT ] ) ;
