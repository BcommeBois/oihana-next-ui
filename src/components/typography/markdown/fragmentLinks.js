/**
 * Rehype plugin : the links to a place of the text (`#a-heading`) lead there. Each heading takes
 * the `id` GitHub would give it, and a link follows an `id` that the cleaning renamed
 * (`user-content-note`). To put after `rehype-sanitize`.
 *
 * @module components/typography/markdown/fragmentLinks
 */

import headingSlug from '../../../helpers/markdown/headingSlug' ;

const HEADING = /^h[1-6]$/ ;

// The one of `rehype-sanitize` : an `id` of the text never takes the place of one of the page.
const PREFIX = 'user-content-' ;

const textOf = node => node.value ?? node.children?.map( textOf ).join( '' ) ?? '' ;

const decode = place =>
{
    try
    {
        return decodeURIComponent( place ) ;
    }
    catch
    {
        return place ;
    }
} ;

/**
 * @param {Object} [options]
 * @param {string} [options.headingPrefix=''] - Put before the name of a heading, in its `id`.
 */
const fragmentLinks = ( { headingPrefix = '' } = {} ) => tree =>
{
    const headings = [] ;
    const links    = [] ;
    const places   = new Map() ; // what a link says → the `id`

    const read = node =>
    {
        const { href , id } = node.properties ?? {} ;

        if ( id )
        {
            places.set( id , id ) ;

            if ( id.startsWith( PREFIX ) )
            {
                places.set( id.slice( PREFIX.length ) , id ) ;
            }
        }
        else if ( HEADING.test( node.tagName ) )
        {
            headings.push( node ) ;
        }

        if ( node.tagName === 'a' && typeof href === 'string' && href.startsWith( '#' ) )
        {
            links.push( node ) ;
        }

        node.children?.forEach( read ) ;
    } ;

    read( tree ) ;

    for ( const heading of headings )
    {
        const slug = headingSlug( textOf( heading ).trim() ) ;

        let name = slug ;

        // Two headings with the same text : `usage`, then `usage-1`.
        for ( let i = 1 ; places.has( name ) ; i++ )
        {
            name = `${ slug }-${ i }` ;
        }

        if ( slug )
        {
            heading.properties = { ...heading.properties , id : PREFIX + headingPrefix + name } ;
            places.set( name , heading.properties.id ) ;
        }
    }

    for ( const { properties } of links )
    {
        const place = properties.href.slice( 1 ) ;
        const id    = places.get( place ) ?? places.get( decode( place ) ) ;

        if ( id )
        {
            properties.href = `#${ id }` ;
        }
    }
} ;

export default fragmentLinks ;
