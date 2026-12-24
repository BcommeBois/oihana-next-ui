import { useEffect , useState } from 'react' ;

import clamp from 'vegas-js-core/src/maths/clamp' ;

/**
 * This close to the end, in seconds, the extract has been heard.
 */
const NEARLY = 0.05 ;

/**
 * Listens to an extract and to nothing else : it stops at its end, and starts again at its
 * start.
 *
 * @module components/media/trimmer/useTrimPlayback
 *
 * @param {React.RefObject<HTMLAudioElement>} audio
 * @param {Object} media - What {@link module:hooks/useMediaElement} returns.
 * @param {{ start : number , end : number }} range
 * @returns {{ playing : boolean , position : number , seek : Function , toggle : Function }}
 */
const useTrimPlayback = ( audio , { currentTime , pause , paused , play , seek } , { end , start } ) =>
{
    // The browser tells its position four times a second : too few to stop in time, and to draw.
    const [ heard , setHeard ] = useState( null ) ;

    useEffect( () =>
    {
        if ( paused )
        {
            setHeard( null ) ;
            return undefined ;
        }

        let frame ;

        const follow = () =>
        {
            const at = audio.current?.currentTime ?? 0 ;

            if ( at >= end )
            {
                pause() ;
                seek( end ) ;
                return ;
            }

            setHeard( at ) ;
            frame = requestAnimationFrame( follow ) ;
        } ;

        follow() ;

        return () => cancelAnimationFrame( frame ) ;
    }
    , [ audio , end , pause , paused , seek ] ) ;

    const position = clamp( heard ?? currentTime , start , end ) ;

    return {
        playing : !paused ,
        position ,
        seek    : seconds => seek( clamp( seconds , start , end ) ) ,
        toggle  : () =>
        {
            if ( !paused )
            {
                pause() ;
                return ;
            }

            seek( position >= end - NEARLY ? start : position ) ;
            void play() ;
        } ,
    } ;
} ;

export default useTrimPlayback ;
