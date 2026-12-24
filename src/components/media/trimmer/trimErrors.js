import { NO_ADDRESS , NO_ENGINE , NO_RANGE , UNREADABLE , WRONG_FORMAT } from '../../../helpers/audio/trim/SoundTrimError' ;

/**
 * Why a sound cannot be cut, for a bundle that does not say it.
 *
 * @module components/media/trimmer/trimErrors
 */
const trimErrors = Object.freeze(
{
    [ NO_ADDRESS   ] : 'This sound could not be fetched, or its server does not allow this page to use it.' ,
    [ NO_ENGINE    ] : 'The tool that cuts a sound could not be loaded.' ,
    [ NO_RANGE     ] : 'This extract is too short.' ,
    [ UNREADABLE   ] : 'This browser cannot read the sound.' ,
    [ WRONG_FORMAT ] : 'Only a sound can be cut here, in MP4, Ogg, WebM, MP3, WAV, FLAC or AAC.' ,
} ) ;

export default trimErrors ;
