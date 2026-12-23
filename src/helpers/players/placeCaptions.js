/**
 * Where a caption goes when its file asks for no place.
 * @type {string}
 */
const AUTO = 'auto' ;

const LINE_BREAK = '\n' ;

// The cues moved here : one whose file asks for a place keeps it.
const moved = new WeakSet() ;

/**
 * Moves the captions of a track to a line, or back to their place. The browser
 * draws them at the bottom of the image, under the controls of a player.
 *
 * @module helpers/players/placeCaptions
 *
 * @param {?TextTrack} track - `cues` is empty until its file is read : to call again on `cuechange`.
 * @param {number|'auto'} line - From {@link module:helpers/players/captionLine}.
 *
 * @example
 * ```js
 * placeCaptions( track , visible ? captionLine( bar.offsetHeight , video.offsetHeight ) : 'auto' ) ;
 * ```
 */
const placeCaptions = ( track , line ) =>
{
    for ( const cue of Array.from( track?.cues ?? [] ) )
    {
        // `line` is where the top of a caption goes : one of two lines starts one line higher.
        const target = line === AUTO ? AUTO : line - ( cue.text ?? '' ).split( LINE_BREAK ).length + 1 ;

        if ( cue.line === target || ( cue.line !== AUTO && !moved.has( cue ) ) )
        {
            continue ;
        }

        cue.line = target ;
        moved.add( cue ) ;
    }
} ;

export default placeCaptions ;
