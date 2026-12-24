import { useCallback , useEffect , useRef , useState } from 'react' ;

import canvasToFile  from '../../../helpers/images/canvasToFile' ;
import isDarkDrawing from '../../../helpers/images/isDarkDrawing' ;
import createSeeker  from '../../../helpers/media/info/createSeeker' ;
import drawVideo     from '../../../helpers/media/info/drawVideo' ;
import frameTimes    from '../../../helpers/media/info/frameTimes' ;
import openVideo     from '../../../helpers/media/info/openVideo' ;
import posterTimes   from '../../../helpers/media/info/posterTimes' ;

import { VIDEO_FRAME_STATUS } from './videoFrameStatus' ;

const { CAPTURING , LOADING , READY , UNREADABLE } = VIDEO_FRAME_STATUS ;

/**
 * The video fills its place, whole. It is an image here : nothing to press on it.
 */
const VIDEO_CLASS = 'pointer-events-none absolute inset-0 size-full object-contain' ;

const NO_TIMES = Object.freeze( [] ) ;

/**
 * A move longer than this is a slow one, in milliseconds : a phone with a video of its own camera.
 * The video then waits for the finger to rest, rather than run after it.
 * @type {number}
 */
const SLOW = 100 ;

/**
 * How long the finger rests before a slow video moves, in milliseconds.
 * @type {number}
 */
const REST = 150 ;

const round = seconds => Math.round( seconds * 1000 ) / 1000 ;

/**
 * Shows where the choice starts : the instant given, else the first of the images proposed
 * that is not black. The one shown can then be chosen by a press on it.
 */
const showFirst = async ( { duration , goTo , times : proposed , video } , given ) =>
{
    if ( Number.isFinite( given ) )
    {
        const time = Math.min( duration , Math.max( 0 , given ) ) ;

        await goTo( time ) ;

        return time ;
    }

    const times = proposed.length > 0 ? proposed : posterTimes( duration ) ;

    for ( const time of times )
    {
        await goTo( time ) ;

        if ( !isDarkDrawing( video() ) )
        {
            return time ;
        }
    }

    await goTo( times[ 0 ] ) ;

    return times[ 0 ] ;
} ;

/**
 * The video shown, the instant it is at, and the image chosen in it.
 *
 * The image comes from the video on the screen : what is seen is what is given.
 *
 * A video whose decoder stops on the way is opened again at the same instant.
 *
 * @module components/media/framePicker/useFrameChoice
 *
 * @param {Object} options
 * @param {number} options.count - How many images are proposed.
 * @param {React.RefObject<?HTMLElement>} options.host - Where the video is put.
 * @param {string} options.name - The name of the image.
 * @param {Function} [options.onChange]
 * @param {Function} [options.onStatus]
 * @param {number} options.size
 * @param {Blob|string} options.source - The same all along.
 * @param {number} [options.time] - The instant to open at, already chosen.
 * @param {number} options.timeout
 * @returns {{ choose : Function , chosen : ?number , commit : Function , duration : ?number , move : Function , position : number , ratio : ?number , shown : ?number , status : string , times : number[] }}
 * `times` are the instants of the images to propose. `shown` is the instant of the image on the screen, late on `position` while the video moves, `null` without one. `move( time )` shows an instant ; `commit()` chooses the one shown, when it has moved ; `choose( time )` does both.
 */
const useFrameChoice = ( { count , host , name , onChange , onStatus , size , source , time : given , timeout } ) =>
{
    const [ capturing , setCapturing ] = useState( false ) ;
    const [ chosen    , setChosen    ] = useState( Number.isFinite( given ) ? round( given ) : null ) ;
    const [ failed    , setFailed    ] = useState( false ) ;
    const [ opened    , setOpened    ] = useState( null ) ;
    const [ position  , setPosition  ] = useState( 0 ) ;
    const [ shown     , setShown     ] = useState( null ) ;

    const player = useRef( null ) ;

    // The instant shown and not chosen yet, and the number of the last move : an image of before it is late.
    const moved = useRef( null ) ;
    const last  = useRef( 0 ) ;

    // How long the last move took, and the wait of a slow video.
    const pace = useRef( 0 ) ;
    const rest = useRef( null ) ;

    const status = failed ? UNREADABLE : !opened ? LOADING : capturing ? CAPTURING : READY ;

    // The host's functions may be new at every render.
    const latest = useRef( {} ) ;
    useEffect( () =>
    {
        latest.current = { name , onChange , onStatus , size } ;
    } ) ;

    useEffect( () =>
    {
        latest.current.onStatus?.( status ) ;
    }
    , [ status ] ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: another source is another component, and the rest is only read at the opening.
    useEffect( () =>
    {
        const controller = new AbortController() ;

        const { signal } = controller ;

        let close ;

        const open = async () =>
        {
            // One at a time : the decoder of the one before is let go first.
            close?.() ;
            close = null ;
            setShown( null ) ;

            const { close : release , ...opening } = await openVideo( source , { signal , timeout } ) ;

            close = () =>
            {
                opening.video.remove() ;
                release() ;
            } ;

            if ( signal.aborted )
            {
                close() ;
                throw signal.reason ;
            }

            opening.video.className = VIDEO_CLASS ;
            host.current?.append( opening.video ) ;

            return opening ;
        } ;

        const start = async () =>
        {
            let { duration , video } = await open() ;

            const renew = async () =>
            {
                ( { video } = await open() ) ;

                return video ;
            } ;

            const onMoved = ( { time , took } ) =>
            {
                pace.current = took ;
                setShown( round( time ) ) ;
            } ;

            const goTo  = createSeeker( video , { onMoved , renew , signal , timeout } ) ;
            const times = frameTimes( duration , count ) ;
            const first = await showFirst( { duration , goTo , times , video : () => video } , given ) ;

            if ( !signal.aborted )
            {
                player.current = { goTo , signal , video : () => video } ;

                setPosition( round( first ) ) ;
                setOpened( { duration , ratio : video.videoWidth / video.videoHeight , times } ) ;
            }
        } ;

        start().catch( () => !signal.aborted && setFailed( true ) ) ;

        return () =>
        {
            clearTimeout( rest.current ) ;
            controller.abort() ;
            player.current = null ;
            close?.() ;
        } ;
    }
    , [] ) ;

    /**
     * Shows an instant. Resolved with the video once it is there, with `null` when something else came meanwhile.
     * On the way, a slow video waits for the finger to rest.
     */
    const show = useCallback( async ( time , { waits = false } = {} ) =>
    {
        const current = player.current ;

        if ( !current )
        {
            return null ;
        }

        const rank = ++last.current ;

        moved.current = time ;
        setCapturing( true ) ;
        setPosition( time ) ;

        const late = () => current.signal.aborted || rank !== last.current ;

        clearTimeout( rest.current ) ;

        // Another move clears the wait : this one then goes no farther.
        if ( waits && pace.current > SLOW )
        {
            await new Promise( resolve => { rest.current = setTimeout( resolve , REST ) ; } ) ;
        }

        try
        {
            await current.goTo( time ) ;
        }
        catch
        {
            if ( !current.signal.aborted )
            {
                setFailed( true ) ;
            }

            return null ;
        }

        return late() ? null : { late , video : current.video() } ;
    }
    , [] ) ;

    const move = useCallback( time => { show( round( time ) , { waits : true } ) ; } , [ show ] ) ;

    const choose = useCallback( async asked =>
    {
        const time = round( asked ) ;

        const showing = show( time ) ;

        moved.current = null ;
        setChosen( time ) ;

        const there = await showing ;

        if ( !there )
        {
            return ;
        }

        const { late , video } = there ;

        try
        {
            const canvas = drawVideo( video , latest.current.size ) ;
            const file   = await canvasToFile( canvas , latest.current.name ) ;

            if ( !late() )
            {
                // Before « ready » : the host never sees it with the image of before.
                latest.current.onChange?.( { file , height : canvas.height , time , width : canvas.width } ) ;
                setCapturing( false ) ;
            }
        }
        catch
        {
            if ( !late() )
            {
                setFailed( true ) ;
            }
        }
    }
    , [ show ] ) ;

    const commit = useCallback( () =>
    {
        if ( moved.current !== null )
        {
            choose( moved.current ) ;
        }
    }
    , [ choose ] ) ;

    return {
        choose ,
        chosen ,
        commit ,
        duration : opened?.duration ?? null ,
        move ,
        position ,
        ratio : opened?.ratio ?? null ,
        shown ,
        status ,
        times : opened?.times ?? NO_TIMES ,
    } ;
} ;

export default useFrameChoice ;
