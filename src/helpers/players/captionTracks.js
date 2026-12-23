/**
 * The kinds of text track a reader chooses from ; chapters and metadata are not
 * read on the image.
 * @type {ReadonlyArray<string>}
 */
const KINDS = Object.freeze( [ 'captions' , 'subtitles' ] ) ;

/**
 * The mode of the text track that is drawn on the image.
 * @type {string}
 */
export const SHOWING = 'showing' ;

/**
 * The captions and the subtitles of a `<video>`, in the order of its `<track>`.
 *
 * @module helpers/players/captionTracks
 *
 * @param {?HTMLMediaElement} element
 * @returns {TextTrack[]}
 *
 * @example
 * ```js
 * const shown = captionTracks( video ).find( track => track.mode === SHOWING ) ;
 * ```
 */
const captionTracks = element => Array.from( element?.textTracks ?? [] ).filter( ( { kind } ) => KINDS.includes( kind ) ) ;

export default captionTracks ;
