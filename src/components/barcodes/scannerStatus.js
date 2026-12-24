/**
 * Where a scanner stands.
 *
 * @module components/barcodes/scannerStatus
 */

export const IDLE      = 'idle' ;
export const STARTING  = 'starting' ;
export const SCANNING  = 'scanning' ;
export const DENIED    = 'denied' ;
export const NO_CAMERA = 'noCamera' ;
export const NO_ENGINE = 'noEngine' ;
export const INSECURE  = 'insecure' ;
export const ERROR     = 'error' ;

/** A photo is being read, gives codes to choose from, or none. */
export const PHOTO_READING = 'photoReading' ;
export const PHOTO_CHOICE  = 'photoChoice' ;
export const PHOTO_NONE    = 'photoNone' ;
