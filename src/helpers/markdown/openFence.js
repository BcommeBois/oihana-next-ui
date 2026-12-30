/**
 * The block of code a Markdown text is still in at its end. Pure.
 *
 * @module helpers/markdown/openFence
 *
 * @param {string} text - What is before the place looked at.
 *
 * @returns {?string} Its opening mark, ` ``` ` for example, or `null` out of a block.
 *
 * @example
 * ```js
 * openFence( 'Text\n```js\nconst a = 1 ;' ) ; // → '```'
 * ```
 */

const QUOTE = /^\s*(?:> ?)+/ ;

const FENCE = /^\s*(?:(?:[-*+]|\d{1,9}[.)])\s+)?(`{3,}|~{3,})(.*)$/ ;

const CLOSE = /^\s*(`{3,}|~{3,})\s*$/ ;

const openFence = text =>
{
    let open   = null ;
    let quoted = false ;

    for ( const line of text.split( /\r?\n/ ) )
    {
        const quote = QUOTE.exec( line )?.[ 0 ] ?? '' ;

        // The end of a quote ends its block of code.
        if ( open && quoted && !quote )
        {
            open = null ;
        }

        const words = open && !quoted ? line : line.slice( quote.length ) ;

        if ( open )
        {
            const close = CLOSE.exec( words )?.[ 1 ] ;

            if ( close?.startsWith( open ) )
            {
                open = null ;
            }
        }
        else
        {
            const [ , mark , name ] = FENCE.exec( words ) ?? [] ;

            if ( mark && !( mark[ 0 ] === '`' && name.includes( '`' ) ) )
            {
                open   = mark ;
                quoted = quote !== '' ;
            }
        }
    }

    return open ;
} ;

export default openFence ;
