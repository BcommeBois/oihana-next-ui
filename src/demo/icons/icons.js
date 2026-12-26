/**
 * The icons the demos draw, given by an address the way a real one is : here
 * the address holds the file itself.
 *
 * @module demo/icons/icons
 */

/**
 * The address of a drawing.
 *
 * @param {string} content - What the `<svg>` holds.
 * @param {string} [viewBox='0 0 24 24']
 * @returns {string}
 */
const addressOf = ( content , viewBox = '0 0 24 24' ) =>
    `data:image/svg+xml,${ encodeURIComponent( `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ viewBox }">${ content }</svg>` ) }` ;

const HOUSE = '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>' ;

export const ICONS =
{
    bike     : addressOf( '<path d="M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2M5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5m0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5m5.8-10 2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5m0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5"/>' ) ,
    book     : addressOf( '<path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2M6 4h5v8l-2.5-1.5L6 12z"/>' ) ,
    building : addressOf( '<path d="M12 7V3H2v18h20V7zM6 19H4v-2h2zm0-4H4v-2h2zm0-4H4V9h2zm0-4H4V5h2zm4 12H8v-2h2zm0-4H8v-2h2zm0-4H8V9h2zm0-4H8V5h2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8zm-2-8h-2v2h2zm0 4h-2v2h2z"/>' ) ,
    calendar : addressOf( '<path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 18H4V8h16z"/>' ) ,
    coffee   : addressOf( '<path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2a2 2 0 0 0 2-2V5c0-1.11-.89-2-2-2m0 5h-2V5h2zM4 19h16v2H4z"/>' ) ,
    house    : addressOf( HOUSE ) ,
    store    : addressOf( '<path d="M20 4H4v2h16zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6zm-9 4H6v-4h6z"/>' ) ,
} ;

/** An icon on an opaque background. */
export const OPAQUE = addressOf( `<path fill="#fff" d="M0 0h24v24H0z"/>${ HOUSE }` ) ;

/** A drawing wider than it is high. */
export const WIDE = addressOf( '<path d="M0 0h30v16H0zM34 0h14v7H34zM34 9h14v7H34z"/>' , '0 0 48 16' ) ;

/** An address that leads nowhere. */
export const MISSING = 'data:image/png;base64,' ;
