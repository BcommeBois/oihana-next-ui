/** `mediabunny` is not installed, or could not be loaded. */
export const NO_ENGINE = 'engine' ;

/** A video, or a sound in a format that cannot be cut. */
export const WRONG_FORMAT = 'format' ;

/** Not there, or its server does not allow this page to use it. */
export const NO_ADDRESS = 'address' ;

/** Damaged, or not a sound at all. */
export const UNREADABLE = 'decode' ;

/** The extract is empty, or shorter than the pieces the sound is made of. */
export const NO_RANGE = 'range' ;

/**
 * Why a sound could not be cut : `reason` is one of the constants above.
 *
 * @module helpers/audio/trim/SoundTrimError
 */
export class SoundTrimError extends Error
{
    /**
     * @param {string} reason
     * @param {Error} [cause]
     */
    constructor( reason , cause )
    {
        super( `Cannot cut the sound : ${ reason }` , { cause } ) ;
        this.name   = 'SoundTrimError' ;
        this.reason = reason ;
    }
}

export default SoundTrimError ;
