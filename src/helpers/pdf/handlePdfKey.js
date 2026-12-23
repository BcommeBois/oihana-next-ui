import isEditableTarget from '../keyboard/isEditableTarget' ;

/**
 * What each key does to a reader, from the page it shows.
 * @type {Readonly<Object<string, function(Object): void>>}
 */
const RUN = Object.freeze(
{
    '+'      : ( { zoomIn } ) => zoomIn() ,
    '-'      : ( { zoomOut } ) => zoomOut() ,
    '='      : ( { zoomIn } ) => zoomIn() ,
    End      : ( { goTo } ) => goTo( Number.POSITIVE_INFINITY ) ,
    Home     : ( { goTo } ) => goTo( 1 ) ,
    PageDown : ( { goTo , page } ) => goTo( page + 1 ) ,
    PageUp   : ( { goTo , page } ) => goTo( page - 1 ) ,
    f        : ( { toggleFullscreen } ) => toggleFullscreen() ,
    r        : ( { rotate } ) => rotate() ,
} ) ;

/**
 * The key of the full screen, and with Ctrl or ⌘ the one of the search.
 * @type {string}
 */
const F_KEY = 'f' ;

/**
 * Answers a key pressed in a PDF, once : Page Up and Page Down turn the pages,
 * Home and End go to the ends, + and − zoom, R turns, F covers the window, and
 * Ctrl or ⌘ with F searches the document rather than the page around it.
 *
 * @module helpers/pdf/handlePdfKey
 *
 * @param {KeyboardEvent} event
 * @param {Object} reader - The handle of {@link module:components/documents/PdfViewer}, with the `page` shown. It keeps the page within the document.
 * @param {Object} [options]
 * @param {boolean} [options.fullscreen=true] - `false` when what is around the reader has the full screen.
 * @returns {boolean} Whether the key was for the reader.
 *
 * @example
 * ```jsx
 * <div onKeyDown={ event => handlePdfKey( event , { ...pdfRef.current , page } ) } tabIndex={ 0 }>…</div>
 * ```
 */
const handlePdfKey = ( event , reader , { fullscreen = true } = {} ) =>
{
    if ( event.defaultPrevented || isEditableTarget( event.target ) )
    {
        return false ;
    }

    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key ;

    if ( event.ctrlKey || event.metaKey )
    {
        if ( key !== F_KEY )
        {
            return false ;
        }

        event.preventDefault() ;
        reader.openSearch() ;

        return true ;
    }

    if ( event.altKey || !Object.hasOwn( RUN , key ) || ( key === F_KEY && !fullscreen ) )
    {
        return false ;
    }

    event.preventDefault() ;

    // Held down, a key goes on turning the pages ; it does not go in and out of the full screen.
    if ( key !== F_KEY || !event.repeat )
    {
        RUN[ key ]( reader ) ;
    }

    return true ;
} ;

export default handlePdfKey ;
