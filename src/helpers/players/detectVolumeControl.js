/**
 * The volume tried : one the tag stores exactly.
 * @type {number}
 */
const TRIED = 0.5 ;

/**
 * Whether a script can set the volume here, tried on a tag.
 *
 * On an iPhone and an iPad it cannot : the volume stays at `1`. Since iOS 15 it
 * may read as changed, then come back a moment later — hence the second look.
 *
 * @module helpers/players/detectVolumeControl
 *
 * @param {HTMLMediaElement} probe - A tag nobody listens to : its volume is changed.
 * @returns {Promise<boolean>}
 */
const detectVolumeControl = async probe =>
{
    probe.volume = TRIED ;

    if ( probe.volume !== TRIED )
    {
        return false ;
    }

    await new Promise( resolve => setTimeout( resolve , 0 ) ) ;

    return probe.volume === TRIED ;
} ;

export default detectVolumeControl ;
