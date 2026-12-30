import headingSlug from '../markdown/headingSlug' ;

/** What opens over the page. */
const LAYERS = 'dialog,[popover],[role="dialog"]' ;

/**
 * The titles of a content, for a page outline. One without an `id` receives one,
 * from its text, so that a link can lead there. Those of a dialog or of a popover are left
 * out : they are in the page even when they are closed.
 *
 * @module helpers/scroll/readHeadings
 *
 * @param {Element} content
 * @param {number[]} levels - The levels to read : `[ 2 , 3 ]` for the `h2` and the `h3`.
 * @returns {{ id : string , label : string , level : number }[]} In the order of the page. A title without a text is left out.
 *
 * @example
 * ```js
 * readHeadings( article.current , [ 2 , 3 ] ) ; // [ { id : 'user-content-usage' , label : 'Usage' , level : 2 } , … ]
 * ```
 */
const readHeadings = ( content , levels ) =>
{
    const headings = [] ;

    for ( const element of content.querySelectorAll( levels.map( level => `h${ level }` ).join( ',' ) ) )
    {
        const label = element.textContent.trim() ;
        const layer = element.closest( LAYERS ) ;

        // The content may be the one of a dialog.
        if ( label && ( !layer || layer.contains( content ) ) )
        {
            // Without a letter or a digit in its text, it has no name of its own.
            element.id ||= headingSlug( label , name => document.getElementById( name ) !== null ) || `title-${ headings.length + 1 }` ;

            headings.push( { id : element.id , label , level : Number( element.tagName.slice( 1 ) ) } ) ;
        }
    }

    return headings ;
} ;

export default readHeadings ;
