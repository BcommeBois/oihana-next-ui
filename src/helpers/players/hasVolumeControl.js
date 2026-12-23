import detectVolumeControl from './detectVolumeControl' ;

let answer = null ;

/**
 * Whether a script can set the volume here, asked once per page.
 *
 * @module helpers/players/hasVolumeControl
 *
 * @returns {Promise<boolean>}
 *
 * @see module:helpers/players/detectVolumeControl
 */
const hasVolumeControl = () =>
{
    answer ??= detectVolumeControl( document.createElement( 'video' ) ) ;

    return answer ;
} ;

export default hasVolumeControl ;
