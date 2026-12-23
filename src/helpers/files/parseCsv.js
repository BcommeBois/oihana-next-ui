/**
 * The separators looked for, the most used first : `;` is the one of Excel
 * where the comma is the one of the decimals.
 * @type {ReadonlyArray<string>}
 */
const SEPARATORS = Object.freeze( [ ';' , ',' , '\t' , '|' ] ) ;

const QUOTE = '"' ;

const LINE_END = '\n' ;

/**
 * The separator of a CSV : the one most found on its first line, outside of the quotes.
 *
 * @param {string} text
 * @returns {string}
 */
const separatorOf = text =>
{
    const counts = new Map( SEPARATORS.map( separator => [ separator , 0 ] ) ) ;

    let quoted = false ;

    for ( const character of text )
    {
        if ( character === QUOTE )
        {
            quoted = !quoted ;
        }
        else if ( !quoted && character === LINE_END )
        {
            break ;
        }
        else if ( !quoted && counts.has( character ) )
        {
            counts.set( character , counts.get( character ) + 1 ) ;
        }
    }

    return SEPARATORS.reduce( ( best , separator ) => ( counts.get( separator ) > counts.get( best ) ? separator : best ) ) ;
} ;

/**
 * The cells of a CSV, line by line. A cell between quotes keeps its separators
 * and its line ends, and a quote doubled in it is one. The empty lines are left out.
 *
 * @module helpers/files/parseCsv
 *
 * @param {string} text - Its lines ending with `\n`.
 * @param {Object} [options]
 * @param {number} [options.maxRows=Infinity] - No more lines than this are kept.
 * @param {string} [options.separator] - Found on the first line by default : `;`, `,`, a tab or `|`.
 * @returns {{ rows : string[][] , truncated : boolean , valid : boolean }} `valid` is `false` when a quote is never closed.
 *
 * @example
 * ```js
 * parseCsv( 'name;price\n"Oak; raw";12,50' ).rows ; // [ [ 'name' , 'price' ] , [ 'Oak; raw' , '12,50' ] ]
 * ```
 */
const parseCsv = ( text , { maxRows = Number.POSITIVE_INFINITY , separator = separatorOf( text ) } = {} ) =>
{
    const rows = [] ;

    let cells  = [] ;
    let cell   = '' ;
    let quoted = false ;
    let index  = 0 ;

    const endCell = () =>
    {
        cells.push( cell ) ;
        cell = '' ;
    } ;

    const endRow = () =>
    {
        endCell() ;

        if ( cells.length > 1 || cells[ 0 ] !== '' )
        {
            rows.push( cells ) ;
        }

        cells = [] ;
    } ;

    // One line more than asked tells that there are others.
    while ( index < text.length && rows.length <= maxRows )
    {
        const character = text[ index ] ;

        if ( quoted )
        {
            if ( character !== QUOTE )
            {
                cell += character ;
            }
            else if ( text[ index + 1 ] === QUOTE )
            {
                cell += QUOTE ;
                index++ ;
            }
            else
            {
                quoted = false ;
            }
        }
        else if ( character === QUOTE && cell === '' )
        {
            quoted = true ;
        }
        else if ( character === separator )
        {
            endCell() ;
        }
        else if ( character === LINE_END )
        {
            endRow() ;
        }
        else
        {
            cell += character ;
        }

        index++ ;
    }

    if ( index >= text.length )
    {
        endRow() ;
    }

    return { rows : rows.slice( 0 , maxRows ) , truncated : rows.length > maxRows , valid : !quoted } ;
} ;

export default parseCsv ;
