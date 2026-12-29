/**
 * The focus of a page, for a list that goes away with the row that has it.
 *
 * `stand()` puts the page in place of `document`, and gives back what takes it away.
 */

const PAGE = 'the page' ;

export const ROW = 'a row' ;

export const button = { focus : () => { document.activeElement = button ; } } ;

/** A dropdown whose list is drawn while `isShown()` says so. */
export const boxOf = isShown =>
({
    contains : () => false ,
    querySelector : selector => selector === '.dropdown-content' && isShown() ? { contains : node => node === ROW } : null ,
    // A row of the list comes first when it opens something too.
    querySelectorAll : () => isShown() ? [ ROW , button ] : [ button ] ,
}) ;

/** @returns {{ leave : Function , listeners : Object , page : string , watch : Function }} `watch` says when the row is drawn. */
export const stand = () =>
{
    const kept      = Object.getOwnPropertyDescriptor( globalThis , 'document' ) ;
    const listeners = {} ;

    let focused = PAGE ;
    let isShown = () => true ;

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
        leave : () =>
        {
            delete globalThis.document ;
            if ( kept ) { Object.defineProperty( globalThis , 'document' , kept ) ; }
        } ,
        listeners ,
        page  : PAGE ,
        watch : shown => { isShown = shown ; } ,
    } ;
} ;
