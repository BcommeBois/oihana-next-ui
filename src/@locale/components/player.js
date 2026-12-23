/**
 * Default copy of the video and audio players (`components/players`).
 *
 * `region` names the player when what it plays has no title. `positionValue`
 * is read aloud on the time slider : the position and the duration (`{0}`,
 * `{1}`) ; `rateValue` is one speed of the list (`{0}`) ; `captionsOff` the
 * choice that hides the captions. `blocked` is said when the browser refused to
 * start by itself.
 *
 * `errors` are keyed by `MEDIA_ERRORS`. `unsupported` accuses neither the format
 * nor the network : a tag gives the same answer for a format it cannot read,
 * a missing file and a session that ended.
 */
const player =
{
    fr :
    {
        blocked              : 'Appuyez sur Lecture pour commencer.' ,
        captions             : 'Sous-titres' ,
        captionsOff          : 'Désactivés' ,
        download             : 'Télécharger' ,
        exitFullscreen       : 'Quitter le plein écran' ,
        exitPictureInPicture : 'Quitter l’image dans l’image' ,
        fullscreen           : 'Plein écran' ,
        loading              : 'Chargement…' ,
        mute                 : 'Couper le son' ,
        pause                : 'Pause' ,
        pictureInPicture     : 'Image dans l’image' ,
        play                 : 'Lecture' ,
        position             : 'Position' ,
        positionValue        : '{0} sur {1}' ,
        rate                 : 'Vitesse' ,
        rateValue            : '{0} ×' ,
        region               : 'Lecteur' ,
        replay               : 'Relire' ,
        retry                : 'Réessayer' ,
        unmute               : 'Rétablir le son' ,
        volume               : 'Volume' ,

        errors :
        {
            aborted     : 'Le chargement a été interrompu.' ,
            decode      : 'La lecture s’est arrêtée : le fichier est peut-être abîmé.' ,
            network     : 'La connexion a été perdue pendant la lecture.' ,
            unsupported : 'Ce fichier n’a pas pu être lu.' ,
        } ,
    } ,

    en :
    {
        blocked              : 'Press Play to start.' ,
        captions             : 'Captions' ,
        captionsOff          : 'Off' ,
        download             : 'Download' ,
        exitFullscreen       : 'Leave full screen' ,
        exitPictureInPicture : 'Leave picture in picture' ,
        fullscreen           : 'Full screen' ,
        loading              : 'Loading…' ,
        mute                 : 'Mute' ,
        pause                : 'Pause' ,
        pictureInPicture     : 'Picture in picture' ,
        play                 : 'Play' ,
        position             : 'Position' ,
        positionValue        : '{0} of {1}' ,
        rate                 : 'Speed' ,
        rateValue            : '{0}×' ,
        region               : 'Player' ,
        replay               : 'Replay' ,
        retry                : 'Retry' ,
        unmute               : 'Unmute' ,
        volume               : 'Volume' ,

        errors :
        {
            aborted     : 'The loading was interrupted.' ,
            decode      : 'Playback stopped : the file may be damaged.' ,
            network     : 'The connection was lost while playing.' ,
            unsupported : 'This file could not be played.' ,
        } ,
    } ,
} ;

export default player ;
