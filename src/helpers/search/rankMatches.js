import toSearchWords from './toSearchWords' ;

/**
 * How well an entry answers a search, best first.
 */
const TITLE        = 0 ;
const TITLE_START  = 1 ;
const TITLE_WORDS  = 2 ;
const TITLE_INSIDE = 3 ;
const KEYWORDS     = 4 ;
const PARENTS      = 5 ;
const NO_MATCH     = Infinity ;

const startsOneOf = ( words , word ) => words.some( candidate => candidate.startsWith( word ) ) ;

const rankOf = ( searched , { keywords , label , parents } ) =>
{
    const title       = toSearchWords( label ) ;
    const joinedTitle = title.join( ' ' ) ;
    const phrase      = searched.join( ' ' ) ;

    if ( joinedTitle === phrase )
    {
        return TITLE ;
    }

    if ( joinedTitle.startsWith( phrase ) )
    {
        return TITLE_START ;
    }

    if ( searched.every( word => startsOneOf( title , word ) ) )
    {
        return TITLE_WORDS ;
    }

    const inTitle = word => joinedTitle.includes( word ) ;

    if ( searched.every( inTitle ) )
    {
        return TITLE_INSIDE ;
    }

    const near       = toSearchWords( keywords ) ;
    const inKeywords = word => inTitle( word ) || startsOneOf( near , word ) ;

    if ( searched.every( inKeywords ) )
    {
        return KEYWORDS ;
    }

    const above = toSearchWords( parents ) ;

    return searched.every( word => inKeywords( word ) || startsOneOf( above , word ) ) ? PARENTS : NO_MATCH ;
} ;

/**
 * The entries that answer a search, the best first.
 *
 * Every word typed has to be found, in any order : in the `label`, in the
 * `keywords` — the other names of the thing — or in the `parents` it sits
 * under. Accents and capitals do not count.
 *
 * The order : the label is the search ; it starts with it ; each word starts a word of the
 * label ; it is elsewhere in the label ; it needs the keywords ; it needs the
 * parents. Two entries that answer as well keep the order they came in.
 *
 * A blank search gives every entry back.
 *
 * @module helpers/search/rankMatches
 *
 * @template {{ keywords ?: string|string[] , label ?: string , parents ?: string[] }} T
 * @param {T[]} [entries]
 * @param {string} [query]
 * @returns {T[]}
 *
 * @example
 * ```js
 * const entries =
 * [
 *     { label : 'Photo'  , keywords : 'webcam camera' , parents : [ 'Media' ] } ,
 *     { label : 'Videos' , parents : [ 'Media' ] } ,
 * ] ;
 *
 * rankMatches( entries , 'webcam' ) ;      // [ Photo ]
 * rankMatches( entries , 'media video' ) ; // [ Videos ]
 * ```
 */
const rankMatches = ( entries , query ) =>
{
    const list = Array.isArray( entries ) ? entries : [] ;

    if ( String( query ?? '' ).trim() === '' )
    {
        return list ;
    }

    const searched = toSearchWords( query ) ;

    if ( searched.length === 0 )
    {
        return [] ;
    }

    return list
        .map( entry => ( { entry , rank : rankOf( searched , entry ) } ) )
        .filter( ( { rank } ) => rank !== NO_MATCH )
        .sort( ( a , b ) => a.rank - b.rank )
        .map( ( { entry } ) => entry ) ;
} ;

export default rankMatches ;
