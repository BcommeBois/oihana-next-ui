/**
 * Markdown media renderers (img, table, hr).
 *
 * @module components/typography/markdown/renderers/media
 */

import Image from 'next/image' ;

/** A size written in the HTML of the text : pixels, or a percentage. */
const toSize = value => /^\d+(\.\d+)?%?$/.test( value ?? '' ) ? ( String( value ).endsWith( '%' ) ? value : `${ value }px` ) : null ;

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
        <table className="table table-zebra">
            { props.children }
        </table>
    </div>
) ;

export const hr = () =>
(
    <hr className="my-8 border-base-300" />
) ;