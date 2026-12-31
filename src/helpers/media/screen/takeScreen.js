import fileStamp         from '../../files/fileStamp' ;
import hideDialogs       from './hideDialogs' ;
import pictureOfStream   from './pictureOfStream' ;
import screenConstraints from './screenConstraints' ;

/**
 * Refused by the reader, by the system or by the site : the browsers do not tell them apart.
 */
const REFUSED = 'NotAllowedError' ;

/**
 * Another tab or window was chosen : the reader stays on this page. Chrome and Edge only.
 *
 * @returns {{ controller? : CaptureController }}
 */
const stayHere = () =>
{
    if ( typeof globalThis.CaptureController !== 'function' )
    {
        return {} ;
    }

    const controller = new globalThis.CaptureController() ;

    try
    {
        controller.setFocusBehavior( 'no-focus-change' ) ;
    }
    catch
    {
        // The browser decides.
    }

    return { controller } ;
} ;

/**
 * Asks for the screen, takes one picture of it and stops the sharing, whatever happens.
 *
 * Called straight from a press : nothing is waited for before the browser is asked,
 * because Safari wants the press itself.
 *
 * @module helpers/media/screen/takeScreen
 *
 * @param {Object} options
 * @param {?Element} [options.from] - What was pressed : the dialogs that hold it are not in the picture.
 * @param {string} options.name - The name of the file, before its date and time.
 * @param {Function} options.wanted - `() => boolean`, `false` once nobody waits for the picture.
 * @param {boolean} [options.wholeScreen=false] - Propose the whole screen too.
 * @returns {Promise<?File>} `null` when it was refused. Rejected when it failed.
 */
const takeScreen = async ( { from , name , wanted , wholeScreen = false } ) =>
{
    let stream ;
    let showDialogs ;

    try
    {
        stream = await navigator.mediaDevices.getDisplayMedia( { ...screenConstraints( wholeScreen ) , ...stayHere() } ) ;

        if ( !wanted() )
        {
            return null ;
        }

        // Not sooner : a question left without an answer would leave an unseen dialog over the page.
        showDialogs = hideDialogs( from ) ;

        return await pictureOfStream( stream , `${ name }-${ fileStamp() }` ) ;
    }
    catch ( error )
    {
        if ( error?.name === REFUSED )
        {
            return null ;
        }

        throw error ;
    }
    finally
    {
        for ( const track of stream?.getTracks() ?? [] )
        {
            track.stop() ;
        }

        showDialogs?.() ;
    }
} ;

export default takeScreen ;
