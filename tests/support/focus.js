/**
 * The focus of a page, for a list that goes away with the row that has it.
 *
 * `stand()` puts the page in place of `document`, and gives back what takes it away.
 */

const PAGE = 'the page' ;

export const ROW = { focus : () => { document.activeElement = ROW ; } } ;

export const button = { focus : options => { button.options = options ; document.activeElement = button ; } , getClientRects : () => [ 1 ] } ;

/** A button left out of the page by its styles. */
export const hidden = { ...button , getClientRects : () => [] } ;

/** A dropdown whose list is drawn while `isShown()` says so. */
export const boxOf = isShown =>
({
    contains : () => false ,
    querySelector : selector => selector === '.dropdown-content' && isShown() ? { contains : node => node === ROW } : null ,
    // A row of the list comes first when it opens something too.
    querySelectorAll : () => isShown() ? [ ROW , hidden , button ] : [ hidden , button ] ,
}) ;

/** @returns {{ frame : Function , leave : Function , listeners : Object , page : string , watch : Function }} `watch` says when the row is drawn, `frame` runs what waits for the next image. */
export const stand = () =>
{
    const kept      = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;
    const listeners = {} ;
    const later     = globalThis.requestAnimationFrame ;
    const frames    = [] ;

    let focused = PAGE ;
    let isShown = () => true ;

    Object.defineProperty( ROW , 'isConnected' , { configurable : true , get : () => isShown() } ) ;

    globalThis.requestAnimationFrame = run => frames.push( run ) ;

    Object.defineProperty( globalThis , 'document' ,
    {
        configurable : true ,
        value :
        {
            get activeElement() { return focused === ROW && !isShown() ? PAGE : focused ; } ,
            set activeElement( node ) { focused = node ; } ,
            addEventListener    : ( type , run ) => { listeners[ type ] = run ; } ,
            body                : PAGE ,
            removeEventListener : type => { delete listeners[ type ] ; } ,
        } ,
    } ) ;

    return {
        frame : () => frames.splice( 0 ).forEach( run => { run() ; } ) ,
        leave : () =>
        {
            globalThis.requestAnimationFrame = later ;
            delete globalThis.document ;
            if ( kept ) { Object.defineProperty( globalThis , 'document' , kept ) ; }
        } ,
        listeners ,
        page  : PAGE ,
        watch : shown => { isShown = shown ; } ,
    } ;
} ;
