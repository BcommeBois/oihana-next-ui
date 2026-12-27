/** The longest wait, in milliseconds. */
const MAX_DELAY = 2000 ;

const DRAWINGS =
[
    '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>' ,
    '<path d="M17 12h2L12 2 5.05 12H7l-3.9 6h6.92v4h3.96v-4H21z"/>' ,
    '<path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2a2 2 0 0 0 2-2V5c0-1.11-.89-2-2-2m0 5h-2V5h2zM4 19h16v2H4z"/>' ,
    '<path d="M20 4H4v2h16zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6zm-9 4H6v-4h6z"/>' ,
] ;

/**
 * An icon : one path on nothing, as a mask wants it.
 *
 * @param {number} row
 * @returns {string}
 */
const icon = row => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${ DRAWINGS[ row % DRAWINGS.length ] }</svg>` ;

/**
 * A landscape, in the hue of its row.
 *
 * @param {number} row
 * @returns {string}
 */
const photo = row =>
{
    const hue = ( row * 47 ) % 360 ;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><path fill="hsl(${ hue } 60% 75%)" d="M0 0h80v80H0z"/><circle cx="58" cy="22" r="9" fill="#fff"/><path fill="hsl(${ hue } 45% 45%)" d="M0 80V56l24-24 22 24 12-10 22 20v14z"/></svg>` ;
} ;

/**
 * Serves a small image after a wait, for the demo of the fades.
 *
 * `GET /api/images/slow?kind=icon&row=4&delay=900` ; any other parameter only
 * makes another address, that the browser does not have yet.
 *
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function GET( request )
{
    const params = new URL( request.url ).searchParams ;

    const delay = Math.min( MAX_DELAY , Math.max( 0 , Number( params.get( 'delay' ) ) || 0 ) ) ;
    const row   = Math.abs( Math.trunc( Number( params.get( 'row' ) ) || 0 ) ) ;

    await new Promise( resolve => setTimeout( resolve , delay ) ) ;

    return new Response( params.get( 'kind' ) === 'icon' ? icon( row ) : photo( row ) ,
    {
        headers : { 'Cache-Control' : 'private, max-age=3600' , 'Content-Type' : 'image/svg+xml' } ,
    } ) ;
}
