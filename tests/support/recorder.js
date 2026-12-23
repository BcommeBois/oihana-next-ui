/** A `MediaRecorder` for tests that have no browser : it writes one piece, when it is stopped. */
export class FakeRecorder extends EventTarget
{
    static types = [ 'audio/mp4;codecs=mp4a.40.2' ] ;

    static last = null ;

    static isTypeSupported( type )
    {
        return FakeRecorder.types.includes( type ) ;
    }

    constructor( stream , options )
    {
        super() ;

        this.content = 'voice' ;
        this.options = options ;
        this.state   = 'inactive' ;
        this.stream  = stream ;

        FakeRecorder.last = this ;
    }

    start()
    {
        this.state = 'recording' ;
    }

    pause()
    {
        this.state = 'paused' ;
    }

    resume()
    {
        this.state = 'recording' ;
    }

    stop()
    {
        this.state = 'inactive' ;

        queueMicrotask( () =>
        {
            this.dispatchEvent( Object.assign( new Event( 'dataavailable' ) , { data : new Blob( [ this.content ] ) } ) ) ;
            this.dispatchEvent( new Event( 'stop' ) ) ;
        } ) ;
    }
}
