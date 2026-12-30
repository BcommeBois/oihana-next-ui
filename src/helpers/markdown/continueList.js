/**
 * What Enter does in a list or a quote of a Markdown text : the next line starts as this one
 * does, with the next number, and an empty item ends the list. Pure.
 *
 * @module helpers/markdown/continueList
 *
 * @param {{ end : number , start : number , value : string }} field - The text and its selection.
 *
 * @returns {?{ end : number , start : number , text : string }} The part to replace, and by what. `null` where Enter is a plain new line.
 *
 * @example
 * ```js
 * continueList( { end : 6 , start : 6 , value : '1. One' } ) ;
 * // → { end : 6 , start : 6 , text : '\n2. ' }
 * ```
 */

import openFence from './openFence' ;

const LINE = /^((?:> ?)*)(\s*)(?:([-*+])|(\d{1,9})([.)]))( +)(\[[ xX]\] +)?/ ;

const QUOTE = /^(?:> ?)+/ ;

/** `* * *` is a line across the page, not a list. */
const RULE = /^(?:> ?)*\s*([-*_])(?: *\1){2,}\s*$/ ;

const continueList = ( { end , start , value } ) =>
{
    const from = start === 0 ? 0 : value.lastIndexOf( '\n' , start - 1 ) + 1 ;
    const next = value.indexOf( '\n' , end ) ;
    const line = value.slice( from , next < 0 ? value.length : next ) ;

    const match = LINE.exec( line ) ;
    const mark  = match?.[ 0 ] ?? QUOTE.exec( line )?.[ 0 ] ;

    if ( !mark || start - from < mark.length || RULE.test( line ) )
    {
        return null ;
    }

    // Inside a block of code, a dash is a dash.
    if ( from > 0 && openFence( value.slice( 0 , from - 1 ) ) !== null )
    {
        return null ;
    }

    if ( start === end && line.slice( mark.length ).trim() === '' )
    {
        return { end : from + line.length , start : from , text : match?.[ 1 ] ?? '' } ;
    }

    if ( !match )
    {
        return { end , start , text : `\n${ mark }` } ;
    }

    const [ , quote , indent , bullet , number , sign , space , task ] = match ;

    return { end , start , text : `\n${ quote }${ indent }${ bullet ?? `${ Number( number ) + 1 }${ sign }` }${ space }${ task ? '[ ] ' : '' }` } ;
} ;

export default continueList ;
