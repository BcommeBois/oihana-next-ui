/**
 * Markdown media renderers (img, table, hr).
 *
 * @module components/typography/markdown/renderers/media
 */

import Image from 'next/image' ;

/** A size written in the HTML of the text : pixels, or a percentage. */
const toSize = value => /^\d+(\.\d+)?(%|px)?$/.test( value ?? '' ) ? ( /\d$/.test( value ) ? `${ value }px` : value ) : null ;

/** One side is enough : the other follows, and the image keeps its shape. */
const getStyle = ( { height , width } ) =>
{
    const h = toSize( height ) ;
    const w = toSize( width ) ;

    return w ? { width : w } : h ? { height : h , width : 'auto' } : undefined ;
} ;

export const img = props =>
{
    if ( !props.src || props.src.trim() === '' )
    {
        return null ;
    }

    const className = "rounded-lg max-w-full h-auto inline-block align-middle" ;
    const style     = getStyle( props ) ;

    // `next/image` refuses any address that does not start with one `/`.
    if ( !/^\/(?!\/)/.test( props.src ) )
    {
        return (
            <img
                id        = { props.id }
                src       = { props.src }
                alt       = { props.alt || '' }
                className = { className }
                style     = { style }
                title     = { props.title }
            />
        ) ;
    }

    return (
        <Image
            id        = { props.id }
            src       = { props.src }
            alt       = { props.alt || '' }
            width     = { 800 }
            height    = { 600 }
            className = { className }
            style     = { style }
            title     = { props.title }
        />
    ) ;
} ;

export const table = props =>
(
    <div className="overflow-x-auto my-4">
        <table id={ props.id } className="table table-zebra">
            { props.children }
        </table>
    </div>
) ;

export const hr = props =>
(
    <hr id={ props.id } className="my-8 border-base-300" />
) ;