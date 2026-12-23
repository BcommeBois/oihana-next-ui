/**
 * A `<video>` or an `<audio>` for tests that have no DOM : the properties a
 * player reads, the methods it calls, and real events.
 */

/** A `TimeRanges` made of `[ start , end ]` pairs. */
export const ranges = ( ...pairs ) => (
{
    end    : index => pairs[ index ][ 1 ] ,
    length : pairs.length ,
    start  : index => pairs[ index ][ 0 ] ,
} ) ;

/** The text tracks of a tag : a list that fires events. */
export class FakeTracks extends EventTarget
{
    constructor( ...tracks )
    {
        super() ;

        this.length = 0 ;

        for ( const item of tracks )
        {
            this.push( item ) ;
        }
    }

    push( track )
    {
        this[ this.length ] = track ;
        this.length += 1 ;
    }

    add( track )
    {
        this.push( track ) ;
        this.dispatchEvent( new Event( 'addtrack' ) ) ;
    }
}

/** A text track of the tag, hidden. */
export const track = ( label , language , props = {} ) => ( { cues : [] , kind : 'subtitles' , label , language , mode : 'disabled' , ...props } ) ;

/** An error of the browser, by its name. */
export const refusal = name => Object.assign( new Error( name ) , { name } ) ;

/** Lets the timers of zero, and the promises before them, run. */
export const settle = () => new Promise( resolve => setTimeout( resolve , 1 ) ) ;

export class FakeMedia extends EventTarget
{
    constructor( props = {} )
    {
        super() ;

        this.listening = [] ;
        this.calls     = [] ;
        this.captured  = [] ;

        Object.assign( this ,
        {
            buffered            : ranges() ,
            controls            : false ,
            currentTime         : 0 ,
            defaultPlaybackRate : 1 ,
            duration            : Number.NaN ,
            ended               : false ,
            error               : null ,
            muted               : false ,
            networkState        : 0 ,
            paused              : true ,
            playbackRate        : 1 ,
            readyState          : 0 ,
            tagName             : 'VIDEO' ,
            volume              : 1 ,
            ...props ,
        } ) ;
    }

    addEventListener( type , listener , options )
    {
        this.listening.push( type ) ;

        if ( options?.capture )
        {
            this.captured.push( type ) ;
        }

        super.addEventListener( type , listener , options ) ;
    }

    removeEventListener( type , listener , options )
    {
        this.listening.splice( this.listening.indexOf( type ) , 1 ) ;
        super.removeEventListener( type , listener , options ) ;
    }

    /** Changes some properties, then fires an event. */
    emit( type , props = {} )
    {
        Object.assign( this , props ) ;
        this.dispatchEvent( new Event( type ) ) ;
    }

    load()
    {
        this.calls.push( 'load' ) ;
        Object.assign( this , { currentTime : 0 , error : null , paused : true , playbackRate : this.defaultPlaybackRate , readyState : 0 } ) ;
    }

    pause()
    {
        this.calls.push( 'pause' ) ;
        this.emit( 'pause' , { paused : true } ) ;
    }

    play()
    {
        this.calls.push( 'play' ) ;
        this.emit( 'play' , { paused : false } ) ;
        return Promise.resolve() ;
    }
}

/** A page with the browser's full screen and picture in picture. */
export class FakeDocument extends EventTarget
{
    constructor( props = {} )
    {
        super() ;

        this.listening = 0 ;

        Object.assign( this ,
        {
            fullscreenElement       : null ,
            fullscreenEnabled       : true ,
            pictureInPictureElement : null ,
            pictureInPictureEnabled : true ,
            ...props ,
        } ) ;
    }

    addEventListener( ...args )
    {
        this.listening += 1 ;
        super.addEventListener( ...args ) ;
    }

    removeEventListener( ...args )
    {
        this.listening -= 1 ;
        super.removeEventListener( ...args ) ;
    }

    showFullscreen( element )
    {
        this.fullscreenElement = element ;
        this.dispatchEvent( new Event( 'fullscreenchange' ) ) ;
    }

    async exitFullscreen()
    {
        this.showFullscreen( null ) ;
    }

    async exitPictureInPicture()
    {
        const element = this.pictureInPictureElement ;

        this.pictureInPictureElement = null ;
        element.emit( 'leavepictureinpicture' ) ;
    }
}
