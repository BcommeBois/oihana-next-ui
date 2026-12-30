/** How the reader has come to a page, and whether they have begun to use it. */
export const BEGUN    = 'begun' ;
export const LOADED   = 'loaded' ;
export const NEW      = 'new' ;
export const RELOADED = 'reloaded' ;
export const RETURNED = 'returned' ;

/** What says that the reader uses the page. */
export const BEGINNINGS = [ 'click' , 'keydown' , 'pointerdown' , 'touchmove' , 'wheel' ] ;

/** The last thing that was heard, and the page it was heard on. */
let last = null ;

/** Without the parameters nor the title, which a page may write in its address by itself. */
const pageOf = address => address.split( /[?#]/ )[ 0 ] ;

const note = kind => { last = { kind , page : pageOf( window.location.href ) } ; } ;

if ( typeof window !== 'undefined' && window.addEventListener )
{
    const { name = '' , type } = performance.getEntriesByType?.( 'navigation' )[ 0 ] ?? {} ;

    // Read later, on a page reached by a link, this says nothing of it.
    if ( pageOf( name ) === pageOf( window.location.href ) )
    {
        note( type === 'reload' || type === 'back_forward' ? RELOADED : LOADED ) ;
    }

    window.addEventListener( 'popstate' , () => note( RETURNED ) ) ;

    for ( const beginning of BEGINNINGS )
    {
        window.addEventListener( beginning , () => note( BEGUN ) , { capture : true , passive : true } ) ;
    }
}

/**
 * Says how the reader has come to this page, for what would move them on it.
 *
 * - `new` : by a link, in the application. The page may still be where the last one was.
 * - `loaded` : the browser has loaded it.
 * - `reloaded` : it has loaded it again, or with the Back button, and gives the reader their place.
 * - `returned` : with Back or Forward, in the application. It gives them their place too.
 * - `begun` : whatever it was, they have used the page since.
 *
 * It listens as soon as it is loaded : `useResetScroll` loads it with the application.
 *
 * @module helpers/routes/readVisit
 *
 * @returns {'begun'|'loaded'|'new'|'reloaded'|'returned'}
 *
 * @example
 * ```js
 * if ( readVisit() === NEW ) { goToTheTitleOfTheAddress() ; }
 * ```
 */
const readVisit = () => last?.page === pageOf( window.location.href ) ? last.kind : NEW ;

export default readVisit ;
