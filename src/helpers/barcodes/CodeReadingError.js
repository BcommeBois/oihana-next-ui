/** The engine could not be loaded, or does not work on this device. */
export const NO_ENGINE = 'noEngine' ;

/** The browser cannot open the image. */
export const UNREADABLE = 'unreadable' ;

/**
 * The reading of an image could not be done — which is not « no code in it ».
 *
 * @module helpers/barcodes/CodeReadingError
 *
 * @example
 * ```js
 * try
 * {
 *     const codes = await detectInImage( file ) ;
 * }
 * catch ( error )
 * {
 *     error.reason ; // 'noEngine' or 'unreadable'
 *     error.cause ;  // what the engine or the browser said
 * }
 * ```
 */
class CodeReadingError extends Error
{
    /**
     * @param {'noEngine'|'unreadable'} reason
     * @param {Error} cause
     */
    constructor( reason , cause )
    {
        super( cause?.message ?? reason , { cause } ) ;

        this.name   = 'CodeReadingError' ;
        this.reason = reason ;
    }
}

export default CodeReadingError ;
