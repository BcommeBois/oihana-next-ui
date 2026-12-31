/**
 * Icons by the words of their names : those of a theme, and those of a search.
 *
 * @module helpers/icons/findIcons
 */

import foldText from '../strings/foldText' ;

const splitWords = text => foldText( text ).split( /[^\p{L}\p{N}]+/u ).filter( Boolean ) ;

/** A word, and what it may be the plural of, in English or in French. */
const singulars = word => ( word.length > 3 ? [ word , word.replace( /[sx]$/ , '' ) , word.replace( /es$/ , '' ) ] : [ word ] ) ;

/** The words that only link the others : « carte de crédit », « tasse à café ». */
const LINKS = new Set( [ 'a' , 'au' , 'aux' , 'd' , 'de' , 'des' , 'du' , 'en' , 'et' , 'l' , 'la' , 'le' , 'les' , 'of' , 'the' ] ) ;

const splitQuery = query =>
{
    const words = splitWords( query ) ;
    const kept  = words.filter( word => !LINKS.has( word ) ) ;

    return kept.length > 0 ? kept : words ;
} ;

/**
 * The entries that carry one of the words, the most telling first : the shortest
 * names, then the order of the words.
 *
 * @param {import('./readIconFamily').IconEntry[]} entries
 * @param {string|string[]} words
 * @returns {import('./readIconFamily').IconEntry[]}
 */
export const findThemeIcons = ( entries , words ) =>
{
    const ranks = new Map( splitWords( Array.isArray( words ) ? words.join( ' ' ) : words ).map( ( word , rank ) => [ word , rank ] ).reverse() ) ;

    const found = [] ;

    for ( const entry of entries )
    {
        const rank = Math.min( ...entry.words.map( word => ranks.get( word ) ?? Number.POSITIVE_INFINITY ) ) ;

        if ( rank !== Number.POSITIVE_INFINITY )
        {
            found.push( { entry , rank } ) ;
        }
    }

    return found
        .sort( ( a , b ) => a.entry.words.length - b.entry.words.length || a.rank - b.rank )
        .map( ( { entry } ) => entry ) ;
} ;

/** The English words behind a typed word, and those behind the keywords it begins. */
const translate = ( word , keywords ) => (
{
    exact : singulars( word ).map( form => keywords.get( form ) ).find( Boolean ) ?? [] ,
    begun : word.length < 3 ? [] : [ ...keywords ].filter( ( [ keyword ] ) => keyword.startsWith( word ) ).flatMap( ( [ , words ] ) => words ) ,
} ) ;

/** How far a name is from a typed word : 0 for the word itself, or `null`. */
const measure = ( { key , words } , { begun , exact , word : typed } ) =>
{
    if ( singulars( typed ).some( form => words.includes( form ) ) )
    {
        return 0 ;
    }

    if ( words.some( word => exact.includes( word ) ) )
    {
        return 1 ;
    }

    if ( words.some( word => word.startsWith( typed ) ) )
    {
        return 2 ;
    }

    if ( words.some( word => begun.includes( word ) ) )
    {
        return 3 ;
    }

    // `shoppingcart`, typed in one word.
    return typed.length > 2 && key.replaceAll( ' ' , '' ).includes( typed ) ? 4 : null ;
} ;

/**
 * The entries whose name answers every typed word, the closest first. The words that
 * only link the others do not count.
 *
 * @param {import('./readIconFamily').IconEntry[]} entries
 * @param {string} query
 * @param {Object<string, string>} [keywords] - What may be typed, and the English words it stands for.
 * @returns {import('./readIconFamily').IconEntry[]}
 *
 * @example
 * ```js
 * findIcons( entries , 'panier' , { panier : 'cart basket' } ) ;
 * ```
 */
const findIcons = ( entries , query , keywords = {} ) =>
{
    const known = new Map( Object.entries( keywords ).map( ( [ keyword , words ] ) => [ foldText( keyword ) , splitWords( words ) ] ) ) ;
    const typed = splitQuery( query ).map( word => ( { ...translate( word , known ) , word } ) ) ;

    if ( typed.length === 0 )
    {
        return entries ;
    }

    const found = [] ;

    for ( const entry of entries )
    {
        const distances = typed.map( word => measure( entry , word ) ) ;

        if ( !distances.includes( null ) )
        {
            found.push( { distance : Math.max( ...distances ) , entry } ) ;
        }
    }

    return found
        .sort( ( a , b ) => a.distance - b.distance || a.entry.words.length - b.entry.words.length )
        .map( ( { entry } ) => entry ) ;
} ;

export default findIcons ;
