import openFence , { createFenceReader } from './openFence' ;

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

/** What a line is to a block of code : in it, or its first one. */
const INSIDE = 'inside' ;
const OPENS  = 'opens' ;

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

/** A line of a table, and the one under its titles. */
const ROW      = /^\s*(?:> ?)*\s*\|/ ;
const ROW_LINE = /^\s*(?:> ?)*\s*\|[\s:|-]+$/ ;

const CELLS = /(?<!\\)(\|)/ ;

const WORD = /[\p{L}\p{N}_'’-]/u ;

const LINKS = /(?<!!)\[((?:\\.|!\[[^\]]*\]\([^()]*\)|\[[^[\]]*\](?!\()|[^[\]\\])*)\]\(((?:[^()\s]|\([^()\s]*\))*)(?:\s+"[^"]*")?\)/g ;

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

/** The marks of a line that go by two, whatever is between them. In a code, or after a `\\`, a sign is a sign. */
const pairsOf = ( line , size ) =>
{
    const text = line.replace( /\\.|`[^`]+`/g , ( { length } ) => '.'.repeat( length ) ) ;

    return SIGNS.flatMap( sign =>
    {
        // `2*3*4` and `a_b_c` are words.
        const strict = sign === '_' || size === 1 ;
        const pairs  = [] ;

        let open = null ;

        for ( const { 0 : run , index } of text.matchAll( sign === '*' ? /\*+/g : /_+/g ) )
        {
            const next  = index + run.length ;
            const after = text[ next ] ?? ' ' ;
            const last  = text[ index - 1 ] ?? ' ' ;

            if ( size === 2 ? run.length < 2 : run.length % 2 === 0 )
            {
                continue ;
            }

            if ( open !== null && last.trim() && !( strict && /\w/.test( after ) ) )
            {
                pairs.push( { close : index , open } ) ;
                open = null ;
            }
            else if ( open === null && after.trim() && !( strict && /\w/.test( last ) ) )
            {
                open = next ;
            }
        }

        return pairs ;
    } ) ;
} ;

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
    const cuts = pairsOf( text , size ).flatMap( ( { close , open } ) => [ open - size , close ] ).sort( ( a , b ) => a - b ) ;

    let bare = '' ;
    let from = 0 ;

    for ( const at of cuts )
    {
        bare += text.slice( from , at ) ;
        from  = at + size ;
    }

    return mark + bare + text.slice( from ) + mark ;
} ;

/** The words of a line that take a mark, without what must stay out of it. */
const partOf = ( line , [ before ] ) =>
{
    const rest = line.slice( before.length ).trimEnd() ;

    // Two spaces at the end are a line break.
    return { after : line.slice( before.length + rest.length ) , before , rest } ;
} ;

const wrap = ( field , size , placeholder ) =>
{
    const { value } = field ;

    const picked = pick( field ) ;

    const { code , from , lines } = linesOf( { ...picked , value } ) ;

    const { end , start } = code[ 0 ] ? picked : afterMark( picked , from , lines[ 0 ] ) ;

    const text = value.slice( start , end ) ;

    if ( text.includes( '\n' ) || ( ROW.test( lines[ 0 ] ) && CELLS.test( text ) ) )
    {
        // A mark does not go from one block to the next : each line, or each cell of a table, has its own.
        const parts = value.slice( picked.start , end ).split( '\n' ).map( ( line , index ) =>
        {
            const whole = lines[ index ] ;

            if ( code[ index ] || NO_TEXT.test( whole ) || ROW_LINE.test( whole ) )
            {
                return [ { after : '' , before : line , rest : '' } ] ;
            }

            return ROW.test( whole )
                 ? line.split( CELLS ).map( cell => cell === '|' ? { after : '' , before : cell , rest : '' } : partOf( cell , /^\s*(?:> ?)*\s*/.exec( cell ) ) )
                 : [ partOf( line , index === 0 ? [ line.slice( 0 , start - picked.start ) ] : START.exec( line ) ) ] ;
        } ) ;

        const full = parts.flat().filter( ( { rest } ) => rest ) ;
        const off  = full.every( ( { rest } ) => unwrapped( rest , size ) !== null ) ;

        if ( full.length === 0 )
        {
            return null ;
        }

        const mark = rest => !rest ? '' : off ? unwrapped( rest , size ) : unwrapped( rest , size ) === null ? wrapped( rest , size ) : rest ;

        const marked = parts.map( line => line.map( ( { after , before , rest } ) => before + mark( rest ) + after ).join( '' ) ).join( '\n' ) ;

        return { end , select : [ 0 , marked.length ] , start : picked.start , text : marked } ;
    }

    if ( code[ 0 ] )
    {
        return null ;
    }

    const outside = SIGNS.some( sign => isOn( Math.min( countBefore( value.slice( 0 , start ) , sign ) , countAfter( value.slice( end ) , sign ) ) , size ) ) ;

    if ( outside )
    {
        return { end : end + size , select : [ 0 , text.length ] , start : start - size , text } ;
    }

    // Within a longer text that is marked : all of it loses its marks.
    const around = pairsOf( lines[ 0 ] , size ).find( ( { close , open } ) => from + open <= start && end <= from + close ) ;

    if ( around )
    {
        const { close , open } = around ;

        const place = at => Math.min( Math.max( at - from - open , 0 ) , close - open ) ;

        return { end : from + close + size , select : [ place( field.start ) , place( field.end ) ] , start : from + open - size , text : lines[ 0 ].slice( open , close ) } ;
    }

    if ( NO_TEXT.test( lines[ 0 ] ) || ROW_LINE.test( lines[ 0 ] ) )
    {
        return null ;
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

/** The lines the selection touches, and which are in a block of code, or open one. */
const linesOf = ( { end , start , value } ) =>
{
    const from = start === 0 ? 0 : value.lastIndexOf( '\n' , start - 1 ) + 1 ;
    const last = end > start && value[ end - 1 ] === '\n' ? end - 1 : end ;
    const next = value.indexOf( '\n' , last ) ;
    const to   = next < 0 ? value.length : next ;

    const lines = value.slice( from , to ).split( '\n' ) ;
    const read  = createFenceReader() ;

    if ( from > 0 )
    {
        value.slice( 0 , from - 1 ).split( '\n' ).forEach( line => { read( line ) ; } ) ;
    }

    const code = lines.map( line =>
    {
        const { inside , open } = read( line ) ;

        return inside ? INSIDE : open ? OPENS : null ;
    } ) ;

    return { code , from , lines , to } ;
} ;

/** A selection that starts with the mark of its line, a list or a title : the mark stays out of it. */
const afterMark = ( { end , start } , from , line ) =>
{
    const first = from + START.exec( line )[ 0 ].length ;

    return { end : Math.max( end , first ) , start : Math.max( start , first ) } ;
} ;

const changeLines = ( field , change ) =>
{
    const { code , from , lines , to } = linesOf( field ) ;

    const text = change( lines , code ).join( '\n' ) ;

    if ( text === lines.join( '\n' ) )
    {
        return null ;
    }

    // The caret stays on its letter, and out of the mark.
    const caret = Math.max( START.exec( text )[ 0 ].length , field.end - from + text.length - ( to - from ) ) ;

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

const widthOf = indent => indent.replaceAll( '\t' , '    ' ).length ;

const sizeOf = mark => /^[-*+]/.test( mark ) ? 2 : mark.length ;

/** The spaces a line needs to stay in the item of a list above it. */
const marginOf = ( before , line ) =>
{
    let at = widthOf( /^\s*/.exec( line )[ 0 ] ) ;

    for ( const above of at === 0 ? [] : before.split( '\n' ).reverse() )
    {
        const [ , indent , mark ] = ANY_ITEM.exec( above ) ;

        const width = widthOf( indent ) ;

        if ( mark && width + sizeOf( mark ) <= at )
        {
            return ' '.repeat( width + sizeOf( mark ) ) ;
        }

        if ( isFull( above ) )
        {
            at = Math.min( at , width ) ;
        }

        if ( at === 0 )
        {
            break ;
        }
    }

    return '' ;
} ;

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

    const margin = marginOf( before , lines.find( isFull ) ?? '' ) ;
    const inItem = lines.every( line => !isFull( line ) || line.startsWith( margin ) ) ;

    const mark = ( inItem ? margin : '' ) + '`'.repeat( Math.max( 3 , ...( code.match( /^\s*`+/gm ) ?? [] ).map( run => run.trim().length + 1 ) ) ) ;

    return { end : to , select : [ mark.length + 1 , mark.length + 1 + code.length ] , start : from , text : `${ mark }\n${ code }\n${ mark }` } ;
} ;

/** What each line is to a list : an item, or a text that is in one, or out of any. */
const readItems = ( lines , code ) =>
{
    let holder = null ;
    let levels = [] ;
    let quoted = '' ;

    return lines.map( ( line , index ) =>
    {
        const inside = code[ index ] === INSIDE ;

        const [ quote , words ] = inside && !quoted ? [ '' , line ] : splitQuote( line ) ;

        if ( inside )
        {
            return { holder , quote , words } ;
        }

        if ( lines.length > 1 && !isFull( words ) )
        {
            return { holder : null , quote , words } ;
        }

        if ( quote.trim() !== quoted )
        {
            levels = [] ;
            quoted = quote.trim() ;
        }

        const [ all , indent , mark ] = ANY_ITEM.exec( words ) ;

        const at = widthOf( indent ) ;

        while ( levels.length > 0 && at - levels.at( -1 ).at < ( levels.at( -1 ).was || 2 ) )
        {
            levels.pop() ;
        }

        const parent = levels.at( -1 ) ?? null ;

        // The next paragraph of an item, its code, or a table.
        if ( !mark && ( parent?.was || code[ index ] || ROW.test( words ) ) )
        {
            holder = parent ;

            return { holder , quote , words } ;
        }

        // The box of a task is in the text of the item : it does not move what is under it.
        const item = { at , indent , parent , rank : 0 , size : 0 , text : words.slice( all.length ) , to : at , was : sizeOf( mark ) } ;

        levels.push( item ) ;
        holder = item ;

        return { item , quote , words } ;
    } ) ;
} ;

const moved = ( words , shift ) => !isFull( words ) ? words : shift > 0 ? ' '.repeat( shift ) + words : words.replace( new RegExp( `^ {0,${ -shift }}` ) , '' ) ;

/** The items of a list, each under its own : a mark of another size moves what is under it. Without `markOf`, they lose their mark. */
const writeItems = ( entries , markOf ) =>
{
    const top = { rank : 0 } ;

    return entries.map( ( { holder , item , quote , words } ) =>
    {
        if ( !item )
        {
            return quote + moved( words , holder ? holder.to + holder.size - holder.at - holder.was : 0 ) ;
        }

        const { at , indent , parent , text } = item ;

        const mark = markOf?.( ++( parent ?? top ).rank ) ?? '' ;

        if ( markOf )
        {
            item.size = sizeOf( mark ) ;
            item.to   = !parent ? at : parent.was ? parent.to + at - parent.at + parent.size - parent.was : parent.to + parent.size ;
        }

        return quote + ( item.to === at ? indent : ' '.repeat( item.to ) ) + mark + text ;
    } ) ;
} ;

const toggleItems = ( field , own , markOf ) => changeLines( field , ( lines , code ) =>
{
    const entries = readItems( lines , code ) ;
    const items   = entries.filter( ( { item } ) => item ) ;

    return writeItems( entries , items.every( ( { words } ) => own.test( words ) ) ? undefined : markOf ) ;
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

    const picked = pick( field ) ;

    const { code , from , lines } = linesOf( { ...picked , value } ) ;

    if ( code[ 0 ] )
    {
        return null ;
    }

    const { end , start } = afterMark( picked , from , lines[ 0 ] ) ;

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

    const words = value.slice( start , end ) ;

    // A link holds in a line, and not another link.
    if ( words.includes( '\n' ) )
    {
        return null ;
    }

    const address = ADDRESS.test( words ) ;

    let text = address || !words.trim() ? placeholder : words.replace( LINKS , '$1' ) ;

    if ( text.replace( /\\./g , '' ).replace( /\[[^[\]]*\]/g , '' ).match( /[[\]]/ ) )
    {
        text = text.replace( /\\.|[[\]]/g , sign => sign.length > 1 ? sign : `\\${ sign }` ) ;
    }

    const url = address ? words.replace( /[()]/g , sign => sign === '(' ? '%28' : '%29' ) : EMPTY_ADDRESS ;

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
            return changeLines( field , ( lines , code ) =>
            {
                const isOut = index => code[ index ] || ROW.test( lines[ index ] ) ;
                const first = lines.filter( ( _ , index ) => !isOut( index ) ).map( line => splitItem( line )[ 1 ] ).find( isFull ) ?? '' ;
                const mark  = nextTitle( TITLE.exec( first )?.[ 1 ].length ?? 0 ) ;

                return lines.map( ( line , index ) =>
                {
                    if ( isOut( index ) )
                    {
                        return line ;
                    }

                    const [ before , words ] = splitItem( line ) ;

                    return isFull( words ) || lines.length === 1 ? before + mark + words.replace( TITLE , '' ) : line ;
                } ) ;
            } ) ;

        default : return null ;
    }
} ;

export default markdownEdit ;
