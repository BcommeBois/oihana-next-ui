/**
 * Markdown heading renderers (h1-h6).
 *
 * @module components/typography/markdown/renderers/headings
 */

import HeadingLink from '../HeadingLink' ;

const CLASSES =
{
    h1 : 'text-4xl font-bold mt-4! mb-2! first:mt-0! sm:mt-8 sm:mb-4' ,
    h2 : 'text-3xl font-bold mt-3! mb-2! sm:mt-6 sm:mb-3' ,
    h3 : 'text-2xl font-semibold mt-2! mb-1! sm:mt-4 sm:mb-2' ,
    h4 : 'text-xl font-semibold mt-2! mb-1! sm:mt-3 sm:mb-2' ,
    h5 : 'text-lg font-semibold mt-1! mb-1! sm:mt-2 sm:mb-1' ,
    h6 : 'text-base font-semibold mt-1! mb-1! sm:mt-2 sm:mb-1' ,
} ;

const plain = Tag => ( { children , id } ) => <Tag id={ id } className={ CLASSES[ Tag ] }>{ children }</Tag> ;

/** A heading for screen readers only, the one of the notes, has no link : its address changes. */
const linked = Tag => ( { children , className , id } ) => id && !className?.includes( 'sr-only' )
    ? <HeadingLink as={ Tag } className={ CLASSES[ Tag ] } id={ id }>{ children }</HeadingLink>
    : <Tag id={ id } className={ CLASSES[ Tag ] }>{ children }</Tag> ;

export const h1 = plain( 'h1' ) ;
export const h2 = plain( 'h2' ) ;
export const h3 = plain( 'h3' ) ;
export const h4 = plain( 'h4' ) ;
export const h5 = plain( 'h5' ) ;
export const h6 = plain( 'h6' ) ;

/** The same, with a button that copies their address. */
export const linkedHeadings = Object.freeze( { h1 : linked( 'h1' ) , h2 : linked( 'h2' ) , h3 : linked( 'h3' ) , h4 : linked( 'h4' ) , h5 : linked( 'h5' ) , h6 : linked( 'h6' ) } ) ;
