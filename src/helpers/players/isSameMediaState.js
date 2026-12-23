const isSameError = ( a , b ) => a === b || ( !!a && !!b && a.code === b.code && a.detail === b.detail ) ;

const isSameCaptions = ( a , b ) => a === b || ( a.length === b.length && a.every( ( { label , language } , index ) => label === b[ index ].label && language === b[ index ].language ) ) ;

/**
 * How the values that are not primitives are compared : read again from the
 * tag each time, they are never the same object twice.
 * @type {Object<string, function(*, *): boolean>}
 */
const COMPARE =
{
    captions : isSameCaptions ,
    error    : isSameError ,
} ;

/**
 * Whether two readings of a tag say the same thing.
 *
 * @module helpers/players/isSameMediaState
 *
 * @param {import('./readMediaState').MediaState} a
 * @param {import('./readMediaState').MediaState} b
 * @returns {boolean}
 */
const isSameMediaState = ( a , b ) => Object.keys( a ).every( key => ( COMPARE[ key ] ?? Object.is )( a[ key ] , b[ key ] ) ) ;

export default isSameMediaState ;
