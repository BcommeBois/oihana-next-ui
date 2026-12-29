/**
 * Rehype plugin : the links to a place of the text (`#a-heading`) lead there. Each heading takes
 * the `id` GitHub would give it, and a link follows an `id` that the cleaning renamed
 * (`user-content-note`), or the name of an anchor (`<a name="note">`). To put after `rehype-sanitize`.
 *
 * @module components/typography/markdown/fragmentLinks
 */

import decodeFragment from '../../../helpers/net/decodeFragment' ;
import headingSlug    from '../../../helpers/markdown/headingSlug' ;

const HEADING = /^h[1-6]$/ ;

// The one of `rehype-sanitize` : an `id` of the text never takes the place of one of the page.
const PREFIX = 'user-content-' ;

// The title of the footnotes, whose `id` is the same in every text.
const NOTES = `${ PREFIX }footnote-label` ;

const textOf = node => node.value ?? node.children?.map( textOf ).join( '' ) ?? '' ;

/**
 * @param {Object} [options]
 * @param {string} [options.headingPrefix] - Put before the name of a heading, in its `id`.
 * @param {string} [options.notes] - What the `id` of the title of the footnotes ends with, for several texts in a page.
 */
const fragmentLinks = ( { headingPrefix , notes } = {} ) => tree =>
{
    const headings = [] ;
    const links    = [] ;
    const places   = new Map() ; // what a link says → the `id`

    const read = node =>
    {
        const properties = node.properties ?? {} ;

        if ( notes && properties.id === NOTES )
        {
            properties.id = NOTES + notes ;
        }

        if ( notes && properties.ariaDescribedBy?.includes( NOTES ) )
        {
            properties.ariaDescribedBy = [ NOTES + notes ] ;
        }

        const { href } = properties ;

        const id = properties.id || ( node.tagName === 'a' && properties.name ) ;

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
        const name = headingSlug( textOf( heading ).trim() , place => places.has( place ) ) ;

        if ( name )
        {
            heading.properties = { ...heading.properties , id : PREFIX + ( headingPrefix ?? '' ) + name } ;
            places.set( name , heading.properties.id ) ;
        }
    }

    for ( const { properties } of links )
    {
        const place = properties.href.slice( 1 ) ;
        const id    = places.get( place ) ?? places.get( decodeFragment( place ) ) ;

        if ( id )
        {
            properties.href = `#${ id }` ;
        }
    }
} ;

export default fragmentLinks ;
