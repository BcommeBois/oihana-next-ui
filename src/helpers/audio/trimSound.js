import loadTrimEngine from './trim/loadTrimEngine' ;

import SoundTrimError , { NO_RANGE , UNREADABLE , WRONG_FORMAT } from './trim/SoundTrimError' ;

const COPIED = Object.freeze(
{
    // Never less than what was asked to go : what is cut is not in the file any more.
    boundaryPolicy : 'shrink' ,
    mode           : 'forced' ,
    // An MP3 only starts at the start of a piece.
    shiftTolerance : Number.POSITIVE_INFINITY ,
} ) ;

/**
 * The formats that can be cut : how each one is written again, and what the file is then.
 */
const formatsOf = engine =>
[
    { input : engine.MP4  , extension : 'm4a'  , type : 'audio/mp4'  , write : () => new engine.Mp4OutputFormat( { fastStart : 'in-memory' } ) } ,
    { input : engine.OGG  , extension : 'ogg'  , type : 'audio/ogg'  , write : () => new engine.OggOutputFormat() } ,
    { input : engine.WEBM , extension : 'webm' , type : 'audio/webm' , write : () => new engine.WebMOutputFormat() } ,
    { input : engine.MP3  , extension : 'mp3'  , type : 'audio/mpeg' , write : () => new engine.Mp3OutputFormat() } ,
    { input : engine.WAVE , extension : 'wav'  , type : 'audio/wav'  , write : () => new engine.WavOutputFormat() } ,
    { input : engine.FLAC , extension : 'flac' , type : 'audio/flac' , write : () => new engine.FlacOutputFormat() } ,
    { input : engine.ADTS , extension : 'aac'  , type : 'audio/aac'  , write : () => new engine.AdtsOutputFormat() } ,
] ;

/**
 * The length of what was written, `0` for a file that holds no sound.
 */
const durationOf = async ( engine , format , buffer ) =>
{
    const written = new engine.Input( { formats : [ format ] , source : new engine.BlobSource( new Blob( [ buffer ] ) ) } ) ;

    try
    {
        const track = await written.getPrimaryAudioTrack() ;

        return track ? await track.computeDuration() - await track.getFirstTimestamp() : 0 ;
    }
    catch
    {
        // An Ogg without a single piece cannot be opened.
        return 0 ;
    }
    finally
    {
        written.dispose() ;
    }
} ;

/**
 * Keeps an extract of a sound, in a new file of the same format. The original is not
 * touched.
 *
 * - **Nothing is encoded again** : no quality is lost, and it takes an instant.
 * - **What is cut is gone** : it is not in the new file. The extract is never longer than
 *   asked, and a little shorter : a sound is made of pieces, and is cut between two of
 *   them. A few hundredths of a second, a tenth or two in a FLAC, nothing in a WAV.
 * - MP4 (`.m4a`), Ogg, WebM, MP3, WAV, FLAC and AAC. A video is refused.
 * - The title and the artist written in the file stay, and so does its cover.
 *
 * It needs the optional `mediabunny`, loaded at the first call : for a device that goes
 * offline, {@link module:helpers/audio/preloadTrimmer} fetches it before.
 *
 * @module helpers/audio/trimSound
 *
 * @param {File|Blob} file
 * @param {{ start : number , end : number }} range - In seconds.
 * @returns {Promise<{ duration : number , file : File }>} The name and the type stay.
 * @throws {SoundTrimError}
 *
 * @example
 * ```js
 * const { duration , file } = await trimSound( note , { start : 3.2 , end : 28.9 } ) ;
 * ```
 */
const trimSound = async ( file , { start , end } ) =>
{
    if ( !( start >= 0 && end > start ) )
    {
        throw new SoundTrimError( NO_RANGE ) ;
    }

    const engine  = await loadTrimEngine() ;
    const formats = formatsOf( engine ) ;

    const input = new engine.Input( { formats : formats.map( format => format.input ) , source : new engine.BlobSource( file ) } ) ;

    try
    {
        const format = await input.getFormat().catch( error =>
        {
            throw new SoundTrimError( WRONG_FORMAT , error ) ;
        } ) ;

        const video = await input.getPrimaryVideoTrack() ;
        const sound = await input.getPrimaryAudioTrack() ;

        if ( video || !sound )
        {
            throw new SoundTrimError( WRONG_FORMAT ) ;
        }

        const { extension , type , write } = formats.find( known => known.input === format ) ;

        const output = new engine.Output( { format : write() , target : new engine.BufferTarget() } ) ;

        // A WAV holds its samples as they are : written one by one, they stay the same, and the cut falls where it is asked.
        const way = format === engine.WAVE
            ? { audio : { codec : await sound.getCodec() , forceTranscode : true } }
            : { copy : COPIED } ;

        const conversion = await engine.Conversion.init( { ...way , input , output , showWarnings : false , trim : { end , start } } ) ;

        if ( !conversion.isValid )
        {
            throw new SoundTrimError( NO_RANGE ) ;
        }

        await conversion.execute() ;

        const { buffer } = output.target ;

        const duration = await durationOf( engine , format , buffer ) ;

        if ( !( duration > 0 ) )
        {
            throw new SoundTrimError( NO_RANGE ) ;
        }

        return {
            duration : Math.round( duration * 1000 ) / 1000 ,
            file     : new File( [ buffer ] , file.name ?? `sound.${ extension }` , { type : file.type || type } ) ,
        } ;
    }
    catch ( error )
    {
        throw error instanceof SoundTrimError ? error : new SoundTrimError( UNREADABLE , error ) ;
    }
    finally
    {
        input.dispose() ;
    }
} ;

export default trimSound ;
