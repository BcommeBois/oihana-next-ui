import SoundTrimError , { NO_ENGINE } from './SoundTrimError' ;

/**
 * Loads `mediabunny`, the optional package that cuts a sound. It is imported here and only
 * here, once : a load that failed is tried again at the next call.
 *
 * @module helpers/audio/trim/loadTrimEngine
 *
 * @returns {Promise<Object>} The module.
 * @throws {SoundTrimError} `engine` when it is not installed, or could not be fetched.
 */
const loadTrimEngine = async () =>
{
    try
    {
        return await import( /* turbopackOptional: true */ 'mediabunny' ) ;
    }
    catch ( error )
    {
        throw new SoundTrimError( NO_ENGINE , error ) ;
    }
} ;

export default loadTrimEngine ;
