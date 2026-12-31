import { clampOffset , zoomAround } from '../../grids/pinchScale' ;

/** The room around the image, for the points of its edges. @type {number} */
export const BOARD_MARGIN = 24 ;

/** The zoom goes there at least, in pixels of the screen for one of the image. @type {number} */
const MOST = 4 ;

/** A small image is not shown larger than that at first. @type {number} */
const LARGEST_WHOLE = 4 ;

/**
 * What a board shows of its image : `zoom` is in pixels of the page for one of the image,
 * `null` for the whole image, which then follows the size of the board.
 *
 * @typedef {{ x : number , y : number , zoom : ?number }} BoardView
 */

/** @type {BoardView} */
export const WHOLE_VIEW = Object.freeze( { x : 0 , y : 0 , zoom : null } ) ;

const padded = ( { height , width } , scale ) => ( { height : height * scale + 2 * BOARD_MARGIN , width : width * scale + 2 * BOARD_MARGIN } ) ;

/**
 * Where the image is and how large, once held in the board.
 *
 * @module helpers/images/annotations/boardView
 *
 * @param {BoardView} view
 * @param {{ image : Object , ratio? : number , room : Object }} board - The sizes of the image and of the board, and the pixels of the screen for one of the page.
 * @returns {{ least : number , most : number , percent : number , scale : number , whole : boolean , x : number , y : number }}
 */
const resolveView = ( view , { image , ratio = 1 , room } ) =>
{
    const least = Math.max( 0.001 , Math.min( ( room.width - 2 * BOARD_MARGIN ) / image.width , ( room.height - 2 * BOARD_MARGIN ) / image.height , LARGEST_WHOLE ) ) ;
    const most  = Math.max( MOST / ratio , least * MOST ) ;

    const scale = view.zoom === null ? least : Math.min( most , Math.max( least , view.zoom ) ) ;

    const place = clampOffset( view , padded( image , scale ) , room ) ;

    return {
        least ,
        most ,
        percent : Math.round( scale * ratio * 100 ) ,
        scale ,
        whole   : scale <= least * 1.001 ,
        x       : place.x + BOARD_MARGIN ,
        y       : place.y + BOARD_MARGIN ,
    } ;
} ;

/**
 * Zooms, a point of the board staying where it is.
 *
 * @param {BoardView} view
 * @param {Object} board
 * @param {( scale : number ) => number} next - From the scale of now to the one wanted.
 * @param {{ x : number , y : number }} [point] - The middle of the board otherwise.
 * @returns {BoardView}
 */
export const zoomView = ( view , board , next , point = { x : board.room.width / 2 , y : board.room.height / 2 } ) =>
{
    const { least , most , scale , x , y } = resolveView( view , board ) ;

    const zoom = Math.min( most , Math.max( least , next( scale ) ) ) ;

    if ( zoom <= least * 1.001 )
    {
        return WHOLE_VIEW ;
    }

    const place = zoomAround( { x , y } , point , scale , zoom ) ;

    return panView( { x : place.x - BOARD_MARGIN , y : place.y - BOARD_MARGIN , zoom } , board , { dx : 0 , dy : 0 } ) ;
} ;

/**
 * Moves inside the image. The same view comes back when it cannot go further.
 *
 * @param {BoardView} view
 * @param {Object} board
 * @param {{ dx : number , dy : number }} by - In pixels of the page.
 * @returns {BoardView}
 */
export const panView = ( view , board , { dx , dy } ) =>
{
    const { scale , whole , x , y } = resolveView( view , board ) ;

    if ( whole )
    {
        return view ;
    }

    const next = clampOffset( { x : x - BOARD_MARGIN + dx , y : y - BOARD_MARGIN + dy } , padded( board.image , scale ) , board.room ) ;

    return next.x === view.x && next.y === view.y ? view : { ...next , zoom : scale } ;
} ;

/**
 * Brings the middle of a box in the board, when it is out of it.
 *
 * @param {BoardView} view
 * @param {Object} board
 * @param {{ height : number , width : number , x : number , y : number }} box - In pixels of the image.
 * @returns {BoardView}
 */
export const revealView = ( view , board , box ) =>
{
    const { scale , x , y } = resolveView( view , board ) ;

    const middle = { x : x + ( box.x + box.width / 2 ) * scale , y : y + ( box.y + box.height / 2 ) * scale } ;

    const { height , width } = board.room ;

    return middle.x >= 0 && middle.x <= width && middle.y >= 0 && middle.y <= height
        ? view
        : panView( view , board , { dx : width / 2 - middle.x , dy : height / 2 - middle.y } ) ;
} ;

export default resolveView ;
