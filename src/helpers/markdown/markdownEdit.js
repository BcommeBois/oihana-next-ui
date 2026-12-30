import openFence from './openFence' ;

/**
 * What a button of a Markdown editor does to a text : the part to replace, by what, and what is
 * selected then. The same button takes its marks out. Pure : nothing is written in the field.
 *
 * @module helpers/markdown/markdownEdit
 *
 * @param {string} action - One of `MARKDOWN_ACTIONS`.
 * @param {{ end : number , start : number , value : string }} field - The text and its selection.
 * @param {Object} [options]
 * @param {string} [options.placeholder='text'] - Written, and selected, when nothing is.
 *
 * @returns {?{ end : number , select : [number,number] , start : number , text : string }} `select` counts from the start of `text`.
 *
 * @example
 * ```js
 * markdownEdit( 'bold' , { end : 5 , start : 0 , value : 'Hello' } ) ;
 * // → { end : 5 , select : [ 2 , 7 ] , start : 0 , text : '**Hello**' }
 * ```
 */

/**
 * @type {Readonly<{ BOLD : string , BULLETS : string , CODE : string , HEADING : string , ITALIC : string , LINK : string , NUMBERS : string , QUOTE : string , TASKS : string }>}
 */
export const MARKDOWN_ACTIONS = Object.freeze(
{
    BOLD    : 'bold' ,
    BULLETS : 'bullets' ,
    CODE    : 'code' ,
    HEADING : 'heading' ,
    ITALIC  : 'italic' ,
    LINK    : 'link' ,
    NUMBERS : 'numbers' ,
    QUOTE   : 'quote' ,
    TASKS   : 'tasks' ,
} ) ;

const { BOLD , BULLETS , CODE , HEADING , ITALIC , LINK , NUMBERS , QUOTE , TASKS } = MARKDOWN_ACTIONS ;

const ADDRESS = /^(?:https?:\/\/|mailto:|\/)\S+$/ ;

const TASK     = /^(\s*)[-*+] \[[ xX]\] / ;
const BULLET   = /^(\s*)[-*+] (?!\[[ xX]\] )/ ;
const NUMBER   = /^(\s*)\d{1,9}[.)] / ;
const ANY_ITEM = /^(\s*)((?:[-*+] (?:\[[ xX]\] )?|\d{1,9}[.)] )?)/ ;
const TITLE    = /^(#{1,6}) +/ ;
const CITED    = /^> ?/ ;
const QUOTES   = /^(?:> ?)*/ ;

/** What a line of a text starts with, that a mark must not go around. */
const START = /^\s*(?:> ?)*(?:[-*+] (?:\[[ xX]\] )?|\d{1,9}[.)] |#{1,6} +)?/ ;

/** A line across the page, and the edge of a block of code. */
const NO_TEXT = /^\s*(?:([-*_])(?: *\1){2,}\s*|(?:`{3,}|~{3,}).*)$/ ;

const WORD = /[\p{L}\p{N}_'’-]/u ;

const LINKS = /(?<!!)\[((?:\\.|!\[[^\]]*\]\([^)]*\)|[^[\]\\])*)\]\(((?:[^()\s]|\([^()\s]*\))*)(?:\s+"[^"]*")?\)/g ;

const EMPTY_ADDRESS = 'https://' ;

/** The word the caret is in, or the caret. */
const wordAt = ( value , caret ) =>
{
    let end   = caret ;
    let start = caret ;

    while ( start > 0 && WORD.test( value[ start - 1 ] ) )
    {
        start-- ;
    }

    while ( end < value.length && WORD.test( value[ end ] ) )
    {
        end++ ;
    }

    // At an end of the word, the next one is meant.
    return start < caret && caret < end ? { end , start } : { end : caret , start : caret } ;
} ;

/** What is meant by a selection : the word around the caret, or the words without the spaces around them. */
const pick = ( { end , start , value } ) =>
{
    if ( start === end )
    {
        return wordAt( value , start ) ;
    }

    const picked = value.slice( start , end ) ;

    return picked.trim()
         ? { end : end - picked.length + picked.trimEnd().length , start : start + picked.length - picked.trimStart().length }
         : { end , start } ;
} ;

/** Both signs make a text bold or italic : ours is the star, which works inside a word too. */
const SIGNS = [ '*' , '_' ] ;

const PAIRS = { 1 : /(?<![*\w])([*_])(?=[^\s*_])([^*_\n]+)(?<=\S)\1(?![*\w])/g , 2 : /(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g } ;

const countBefore = ( text , sign ) => text.length - text.replace( sign === '*' ? /\*+$/ : /_+$/ , '' ).length ;

const countAfter = ( text , sign ) => text.length - text.replace( sign === '*' ? /^\*+/ : /^_+/ , '' ).length ;

/** Three stars are both : one is italic, two are bold. */
const isOn = ( count , size ) => size === 2 ? count >= 2 : count % 2 === 1 ;

/** The text without its marks, or `null` when it is not marked as a whole : `**a** and **b**` is not. */
const unwrapped = ( text , size ) =>
{
    for ( const sign of SIGNS )
    {
        const count = Math.min( countAfter( text , sign ) , countBefore( text , sign ) ) ;

        if ( isOn( count , size ) && text.length > 2 * count )
        {
            const twice = sign.repeat( 2 ) ;
            const bare  = text.slice( count , -count ) ;

            if ( !( size === 2 ? bare : bare.replaceAll( twice , '' ) ).includes( size === 2 ? twice : sign ) )
            {
                return text.slice( size , -size ) ;
            }
        }
    }

    return null ;
} ;

/** Marked as a whole : the marks it had inside go. */
const wrapped = ( text , size ) =>
{
    const mark = '*'.repeat( size ) ;

    return mark + text.replace( PAIRS[ size ] , '$2' ) + mark ;
} ;

const wrap = ( field , size , placeholder ) =>
{
    const { value } = field ;

    const { end , start } = pick( field ) ;

    const text = value.slice( start , end ) ;

    if ( text.includes( '\n' ) )
    {
        // A mark does not go from one block to the next : each line has its own.
        const lines = text.split( '\n' ).map( line =>
        {
            const before = NO_TEXT.test( line ) ? line : START.exec( line )[ 0 ] ;
            const rest   = line.slice( before.length ).trimEnd() ;

            // Two spaces at the end are a line break.
            return { after : line.slice( before.length + rest.length ) , before , rest } ;
        } ) ;

        const off = lines.every( ( { rest } ) => !rest || unwrapped( rest , size ) !== null ) ;

        const marked = lines.map( ( { after , before , rest } ) => before + ( !rest ? '' : off ? unwrapped( rest , size ) : unwrapped( rest , size ) === null ? wrapped( rest , size ) : rest ) + after ).join( '\n' ) ;

        return { end , select : [ 0 , marked.length ] , start , text : marked } ;
    }

    const outside = SIGNS.some( sign => isOn( Math.min( countBefore( value.slice( 0 , start ) , sign ) , countAfter( value.slice( end ) , sign ) ) , size ) ) ;

    if ( outside )
    {
        return { end : end + size , select : [ 0 , text.length ] , start : start - size , text } ;
    }

    const bare = unwrapped( text , size ) ;

    if ( bare !== null )
    {
        return { end , select : [ 0 , bare.length ] , start , text : bare } ;
    }

    const marked = wrapped( text || placeholder , size ) ;

    return { end , select : [ size , marked.length - size ] , start , text : marked } ;
} ;

const longest = ( text , runs ) => Math.max( 0 , ...( text.match( runs ) ?? [] ).map( ( { length } ) => length ) ) ;

/** A code in a sentence. */
const wrapCode = ( field , placeholder ) =>
{
    const { value } = field ;

    const { end , start } = pick( field ) ;

    const text = value.slice( start , end ) ;

    const [ before ] = /`* ?$/.exec( value.slice( 0 , start ) ) ;
    const [ after  ] = /^ ?`*/.exec( value.slice( end ) ) ;

    if ( before.includes( '`' ) && before.length === after.length && before.trim() === after.trim() && ( before.trim() === before || /^`|`$/.test( text ) ) )
    {
        return { end : end + after.length , select : [ 0 , text.length ] , start : start - before.length , text } ;
    }

    const [ , mark , inner ] = /^(`+)([\s\S]*[^`])\1$/.exec( text ) ?? [] ;

    if ( mark && inner[ 0 ] !== '`' && !( inner.match( /`+/g ) ?? [] ).includes( mark ) )
    {
        return { end , select : [ 0 , inner.length ] , start , text : inner } ;
    }

    const inside = text || placeholder ;

    // Longer than any in the text, or the code would stop there.
    const sign = '`'.repeat( longest( inside , /`+/g ) + 1 ) ;
    const gap  = /^`|`$/.test( inside ) ? ' ' : '' ;
    const from = sign.length + gap.length ;

    return { end , select : [ from , from + inside.length ] , start , text : sign + gap + inside + gap + sign } ;
} ;

/** The lines the selection touches. */
const linesOf = ( { end , start , value } ) =>
{
    const from = start === 0 ? 0 : value.lastIndexOf( '\n' , start - 1 ) + 1 ;
    const last = end > start && value[ end - 1 ] === '\n' ? end - 1 : end ;
    const next = value.indexOf( '\n' , last ) ;
    const to   = next < 0 ? value.length : next ;

    return { from , lines : value.slice( from , to ).split( '\n' ) , to } ;
} ;

const changeLines = ( field , change ) =>
{
    const { from , lines , to } = linesOf( field ) ;

    const changed = change( lines ) ;
    const text    = changed.join( '\n' ) ;

    // The caret stays on its letter.
    const caret = Math.max( 0 , field.end - from + text.length - ( to - from ) ) ;

    return { end : to , select : field.start === field.end ? [ caret , caret ] : [ 0 , text.length ] , start : from , text } ;
} ;

const isFull = line => line.trim() !== '' ;

/** The marks of a quote, and what is after them. */
const splitQuote = line =>
{
    const [ quote ] = QUOTES.exec( line ) ;

    return [ quote , line.slice( quote.length ) ] ;
} ;

const EDGE = /^\s*(?:`{3,}|~{3,})/ ;

/** Several lines of code : between two marks of their own, or out of them. */
const fence = field =>
{
    const { value } = field ;

    const { from , lines , to } = linesOf( field ) ;

    if ( lines.length > 2 && EDGE.test( lines[ 0 ] ) && openFence( value.slice( 0 , from ) ) === null && openFence( lines.slice( 0 , -1 ).join( '\n' ) ) !== null && openFence( lines.join( '\n' ) ) === null )
    {
        const inside = lines.slice( 1 , -1 ).join( '\n' ) ;

        return { end : to , select : [ 0 , inside.length ] , start : from , text : inside } ;
    }

    const code = lines.join( '\n' ) ;

    const before = value.slice( 0 , Math.max( 0 , from - 1 ) ) ;
    const above  = before.lastIndexOf( '\n' ) + 1 ;
    const below  = value.indexOf( '\n' , to + 1 ) < 0 ? value.length : value.indexOf( '\n' , to + 1 ) ;

    if ( from > 0 && EDGE.test( before.slice( above ) ) && openFence( before ) !== null && openFence( value.slice( 0 , to ) ) !== null && openFence( value.slice( 0 , below ) ) === null )
    {
        return { end : below , select : [ 0 , code.length ] , start : above , text : code } ;
    }

    const mark = '`'.repeat( Math.max( 3 , longest( code , /^\s*`+/gm ) + 1 ) ) ;

    return { end : to , select : [ mark.length + 1 , mark.length + 1 + code.length ] , start : from , text : `${ mark }\n${ code }\n${ mark }` } ;
} ;

/** The items of a list, each under its own : a mark of another size moves what is under it. */
const toItems = ( lines , markOf ) =>
{
    const top = { rank : 0 } ;

    let levels = [] ;
    let quoted = '' ;

    return lines.map( line =>
    {
        const [ quote , words ] = splitQuote( line ) ;

        if ( lines.length > 1 && !isFull( words ) )
        {
            return line ;
        }

        if ( quote.trim() !== quoted )
        {
            levels = [] ;
            quoted = quote.trim() ;
        }

        const [ all , indent , was ] = ANY_ITEM.exec( words ) ;

        const at = indent.replaceAll( '\t' , '    ' ).length ;

        while ( levels.length > 0 && at - levels.at( -1 ).at < ( levels.at( -1 ).was || 2 ) )
        {
            levels.pop() ;
        }

        const parent = levels.at( -1 ) ;
        const mark   = markOf( ++( parent ?? top ).rank ) ;

        // The box of a task is in the text of the item : it does not move what is under it.
        const size = mark.startsWith( '-' ) ? 2 : mark.length ;
        const old  = /^[-*+]/.test( was ) ? 2 : was.length ;
        const to   = !parent ? at : parent.was ? parent.to + at - parent.at + parent.size - parent.was : parent.to + parent.size ;

        levels.push( { at , rank : 0 , size , to , was : old } ) ;

        return quote + ( to === at ? indent : ' '.repeat( to ) ) + mark + words.slice( all.length ) ;
    } ) ;
} ;

const toggleItems = ( field , own , markOf ) => changeLines( field , lines =>
{
    const full = lines.filter( line => isFull( splitQuote( line )[ 1 ] ) ) ;

    return full.length > 0 && full.every( line => own.test( splitQuote( line )[ 1 ] ) )
         ? lines.map( line => splitQuote( line )[ 0 ] + splitQuote( line )[ 1 ].replace( ANY_ITEM , '$1' ) )
         : toItems( lines , markOf ) ;
} ) ;

/** Without one, a large title ; then a small one ; then none. */
const nextTitle = level => level === 0 ? '## ' : level === 2 ? '### ' : '' ;

/** What a title goes after : the marks of a quote and of a list. */
const splitItem = line =>
{
    const [ quote , words ] = splitQuote( line ) ;
    const [ item ]          = ANY_ITEM.exec( words ) ;

    return [ quote + item , words.slice( item.length ) ] ;
} ;

const toLink = ( field , placeholder ) =>
{
    const { value } = field ;

    const { end , start } = pick( field ) ;

    const { from , lines } = linesOf( { end , start , value } ) ;

    for ( const match of lines.join( '\n' ).matchAll( LINKS ) )
    {
        const at = from + match.index ;
        const to = at + match[ 0 ].length ;

        // In a link, or all of it : it goes, and what the reader wrote stays.
        if ( ( at < start && end < to ) || ( at === start && end === to ) )
        {
            const text = match[ 1 ] === placeholder && match[ 2 ] !== EMPTY_ADDRESS ? match[ 2 ] : match[ 1 ] ;

            return { end : to , select : [ 0 , text.length ] , start : at , text } ;
        }
    }

    const picked = value.slice( start , end ) ;

    // A link holds in a line, and not another link.
    if ( picked.includes( '\n' ) )
    {
        return null ;
    }

    const address = ADDRESS.test( picked ) ;

    let text = address || !picked.trim() ? placeholder : picked.replace( LINKS , '$1' ) ;

    if ( text.replace( /\\./g , '' ).replace( /\[[^[\]]*\]/g , '' ).match( /[[\]]/ ) )
    {
        text = text.replace( /\\.|[[\]]/g , sign => sign.length > 1 ? sign : `\\${ sign }` ) ;
    }

    const url = address ? picked.replace( /[()]/g , sign => sign === '(' ? '%28' : '%29' ) : EMPTY_ADDRESS ;

    return {
        end ,
        select : text === placeholder ? [ 1 , 1 + text.length ] : [ text.length + 3 , text.length + 3 + url.length ] ,
        start ,
        text   : `[${ text }](${ url })` ,
    } ;
} ;

const markdownEdit = ( action , field , { placeholder = 'text' } = {} ) =>
{
    switch ( action )
    {
        case BOLD    : return wrap( field , 2 , placeholder ) ;
        case ITALIC  : return wrap( field , 1 , placeholder ) ;
        case LINK    : return toLink( field , placeholder ) ;
        case BULLETS : return toggleItems( field , BULLET , () => '- ' ) ;
        case NUMBERS : return toggleItems( field , NUMBER , rank => `${ rank }. ` ) ;
        case TASKS   : return toggleItems( field , TASK , () => '- [ ] ' ) ;
        case CODE    : return field.value.slice( field.start , field.end ).trim().includes( '\n' ) ? fence( field ) : wrapCode( field , placeholder ) ;

        case QUOTE :
            return changeLines( field , lines =>
            {
                const off = lines.every( line => CITED.test( line ) ) ;

                return lines.map( line => off ? line.replace( CITED , '' ) : `> ${ line }` ) ;
            } ) ;

        case HEADING :
            return changeLines( field , lines =>
            {
                const first = lines.map( line => splitItem( line )[ 1 ] ).find( isFull ) ?? '' ;
                const mark  = nextTitle( TITLE.exec( first )?.[ 1 ].length ?? 0 ) ;

                return lines.map( line =>
                {
                    const [ before , words ] = splitItem( line ) ;

                    return isFull( words ) || lines.length === 1 ? before + mark + words.replace( TITLE , '' ) : line ;
                } ) ;
            } ) ;

        default : return null ;
    }
} ;

export default markdownEdit ;
