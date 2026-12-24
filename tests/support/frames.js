/**
 * A page whose videos open, move and draw, for tests that have no DOM.
 */
import { FakeMedia } from './media' ;

const LIGHT = 200 ;

/**
 * A `document` that makes videos and canvases. A canvas says, in its file, the instant drawn on it.
 *
 * @param {Object} [options]
 * @param {Function} [options.dark] - `( time ) => boolean`.
 * @param {Function} [options.breaks] - `( video , videos ) => boolean`, whether its decoder stops at this move.
 * @param {boolean} [options.fails] - The video cannot be opened.
 * @param {boolean} [options.fixed] - The video never moves : a server that does not send pieces.
 * @param {number} [options.wait=0] - How long a move takes, in milliseconds.
 */
export const framePage = ( { breaks = () => false , dark = () => false , duration = 60 , fails = false , fixed = false , videoHeight = 1080 , videoWidth = 1920 , wait = 0 } = {} ) =>
{
    const videos = [] ;

    class Video extends FakeMedia
    {
        constructor()
        {
            super( { currentTime : undefined } ) ;

            this.moves   = [] ;
            this.removed = 0 ;
            this.time    = 0 ;

            Object.defineProperty( this , 'currentTime' ,
            {
                get : () => this.time ,
                set : value =>
                {
                    if ( value === undefined )
                    {
                        return ;
                    }

                    this.moves.push( value ) ;

                    if ( breaks( this , videos ) )
                    {
                        queueMicrotask( () => this.emit( 'error' , { error : new Error( 'decoder' ) } ) ) ;
                        return ;
                    }

                    setTimeout( () =>
                    {
                        this.time = fixed ? 0 : value ;
                        this.dispatchEvent( new Event( 'seeked' ) ) ;
                    }
                    , wait ) ;
                } ,
            } ) ;

            videos.push( this ) ;
        }

        load()
        {
            if ( this.src )
            {
                queueMicrotask( () => ( fails ? this.emit( 'error' , { error : new Error( 'unknown format' ) } ) : this.emit( 'loadedmetadata' , { duration , videoHeight , videoWidth } ) ) ) ;
            }
        }

        remove()
        {
            this.removed += 1 ;
        }

        removeAttribute()
        {
            this.src = undefined ;
        }
    }

    const canvas = () =>
    {
        let time ;

        return {
            getContext : () => (
            {
                drawImage    : source => { time = source.time ?? source.drawn() ; } ,
                getImageData : () => ( { data : dark( time ) ? [ 0 , 0 , 0 , 255 ] : [ LIGHT , LIGHT , LIGHT , 255 ] } ) ,
            } ) ,
            drawn  : () => time ,
            toBlob : ( give , type ) => setTimeout( () => give( new Blob( [ `image at ${ time }` ] , { type } ) ) , 0 ) ,
        } ;
    } ;

    return { createElement : name => ( name === 'canvas' ? canvas() : new Video() ) , videos } ;
} ;
