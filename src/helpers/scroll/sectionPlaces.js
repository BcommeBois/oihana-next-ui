import isShown from './isShown' ;

/**
 * Where the parts of a page are, and where it scrolls to show one of them.
 *
 * @module helpers/scroll/sectionPlaces
 */

/** A browser rounds where it scrolls : two pixels away is there. */
export const NEAR = 2 ;

/** Room left over a part one arrives at, in pixels. */
export const ROOM = 16 ;

/** How many children of a frame are looked at, to find the bar that stays at its top. */
const FIRST = 3 ;

/** The height of the bar that stays at the top of a frame, over its content. */
export const barOf = frame =>
{
    const surface = frame === document.scrollingElement ? document.body : frame ;

    const heights = Array.from( surface.children ).slice( 0 , FIRST ).map( element =>
    {
        const { position , top } = getComputedStyle( element ) ;

        const { height } = element.getBoundingClientRect() ;

        // As high as the page, it is a menu beside it.
        return ( position === 'sticky' || position === 'fixed' ) && top === '0px' && height < frame.clientHeight / 2 ? height : 0 ;
    } ) ;

    return Math.max( 0 , ...heights ) ;
} ;

/** @returns {?HTMLElement} The part, or `null` when it is not drawn. */
const partOf = id =>
{
    const element = document.getElementById( id ) ;

    return isShown( element ) ? element : null ;
} ;

/** In pixels, a percentage being one of the height. `auto` is none. */
const pixels = ( value , height ) => ( Number.parseFloat( value ) || 0 ) * ( value?.endsWith( '%' ) ? height / 100 : 1 ) ;

/** The top of what is seen of a frame, in the window. */
const topOf = frame => frame === document.scrollingElement ? 0 : frame.getBoundingClientRect().top + frame.clientTop ;

/** How far a part is from where the browser puts it for a link : the margin it asks for, under the padding of its frame. */
const distanceOfLink = ( element , frame ) =>
    element.getBoundingClientRect().top - topOf( frame ) - pixels( getComputedStyle( element ).scrollMarginTop ) - pixels( getComputedStyle( frame ).scrollPaddingTop , frame.clientHeight ) ;

/** How far a part is from where it is read, under the bar and its room, or where a link puts it. Negative once it has passed. */
const distanceOf = ( element , frame , bar , gap ) =>
    Math.min( element.getBoundingClientRect().top - topOf( frame ) - bar - gap , distanceOfLink( element , frame ) ) ;

/** @returns {boolean} Whether a frame is where a link to this part puts it, or `useResetScroll` after it, or as near as it can. */
export const isAtLink = ( id , frame ) =>
{
    const element = partOf( id ) ;

    if ( !element )
    {
        return false ;
    }

    const { clientHeight , scrollHeight , scrollTop } = frame ;

    return [ distanceOfLink( element , frame ) , distanceOf( element , frame , barOf( frame ) , ROOM ) ].some( distance =>
    {
        const top = Math.max( 0 , Math.min( scrollTop + distance , scrollHeight - clientHeight ) ) ;

        return Math.abs( top - scrollTop ) <= NEAR ;
    } ) ;
} ;

/**
 * The part one is reading : the last one whose start has reached the top, and the
 * last of all at the end of the page.
 *
 * @param {string[]} ids - In the order of the page.
 * @param {Element} frame - What scrolls.
 * @param {{ gap? : number , offset? : number }} [options]
 * @returns {?string} `null` before the first one.
 */
export const readSection = ( ids , frame , { gap = 0 , offset } = {} ) =>
{
    const { clientHeight , scrollHeight , scrollTop } = frame ;

    const ended = scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - NEAR ;
    const bar   = offset ?? barOf( frame ) ;

    return ids.findLast( id =>
    {
        const element = partOf( id ) ;

        return element && ( ended || distanceOf( element , frame , bar , gap ) <= NEAR ) ;
    } ) ?? null ;
} ;

/**
 * Where to scroll to read a part.
 *
 * @param {string} id
 * @param {Element} frame - What scrolls.
 * @param {{ gap? : number , offset? : number }} [options]
 * @returns {?{ element : HTMLElement , top : number }} `null` when the part is not in the page.
 */
export const placeSection = ( id , frame , { gap = 0 , offset } = {} ) =>
{
    const element = partOf( id ) ;

    if ( !element )
    {
        return null ;
    }

    const { clientHeight , scrollHeight , scrollTop } = frame ;

    const top = scrollTop + distanceOf( element , frame , offset ?? barOf( frame ) , gap ) ;

    // A short part at the end cannot reach the top.
    return { element , top : Math.max( 0 , Math.min( top , scrollHeight - clientHeight ) ) } ;
} ;
