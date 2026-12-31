'use client' ;

/**
 * One picture of the page, taken by the browser when the reader asks for it.
 *
 * The browser asks each time, and the reader chooses what is shared : the tab, put first by
 * Chrome and Edge ; a window or the screen elsewhere, with the bar of the browser in the
 * picture. One image is taken, then the sharing stops at once.
 *
 * The dialog that holds the button is not in the picture : it is made transparent for an
 * instant, after the reader has accepted. It stays open, with its focus and what was typed.
 *
 * 🚨 **Show the picture before it is sent.** Only Chrome and Edge can leave the whole
 * screen out of the choice : elsewhere, the reader may share more than they meant to.
 *
 * It needs HTTPS (`localhost` aside). In Chrome and Edge, a site forbids it with
 * `Permissions-Policy: display-capture=()`. Nothing is kept and nothing is sent.
 *
 * @module hooks/useScreenCapture
 *
 * @param {Object} [options]
 * @param {string} [options.fileName='capture'] - The name of the file, before its date and time.
 * @param {boolean} [options.wholeScreen=false] - Let Chrome and Edge propose the whole screen.
 * @returns {{ capture : Function , capturing : boolean , error : ?Error , supported : boolean }}
 *   `capture( event )`, called straight from a press, gives a JPEG `File`, or `null` when the
 *   reader refused or it failed : `error` then says why, and stays `null` for a refusal.
 *
 * @example
 * ```jsx
 * const { capture , capturing , supported } = useScreenCapture() ;
 *
 * const onClick = async event =>
 * {
 *     const file = await capture( event ) ;
 *
 *     if ( file )
 *     {
 *         setPicture( file ) ;
 *     }
 * } ;
 *
 * { supported && <Button busy={ capturing } onClick={ onClick }>Capture the page</Button> }
 * ```
 */

import { useEffect , useRef , useState , useSyncExternalStore } from 'react' ;

import canCaptureScreen from '../helpers/media/canCaptureScreen' ;
import takeScreen       from '../helpers/media/screen/takeScreen' ;

const subscribe = () => () => {} ;

const never = () => false ;

const useScreenCapture = ( { fileName = 'capture' , wholeScreen = false } = {} ) =>
{
    const [ capturing , setCapturing ] = useState( false ) ;
    const [ error     , setError     ] = useState( null ) ;

    const supported = useSyncExternalStore( subscribe , canCaptureScreen , never ) ;

    const asking  = useRef( false ) ;
    const mounted = useRef( false ) ;

    useEffect( () =>
    {
        mounted.current = true ;
        return () =>
        {
            mounted.current = false ;
        } ;
    }
    , [] ) ;

    const capture = async event =>
    {
        if ( asking.current || !canCaptureScreen() )
        {
            return null ;
        }

        asking.current = true ;

        // Read before anything is waited for : the event loses its `currentTarget` after.
        const asked = takeScreen( { from : event?.currentTarget , name : fileName , wanted : () => mounted.current , wholeScreen } ) ;

        setCapturing( true ) ;
        setError( null ) ;

        let file    = null ;
        let failure = null ;

        try
        {
            file = await asked ;
        }
        catch ( reason )
        {
            failure = reason ;
        }

        asking.current = false ;

        if ( !mounted.current )
        {
            return null ;
        }

        setCapturing( false ) ;
        setError( failure ) ;

        return file ;
    } ;

    return { capture , capturing , error , supported } ;
} ;

export default useScreenCapture ;
