/**
 * Default copy of `CameraCapture` and `CameraCaptureModal`.
 *
 * `count` takes the photos kept and those wanted (`{0}`, `{1}`), `cameraName` the rank of
 * a camera the browser does not name. `errors` are the states of `useMediaStream`.
 */
const cameraCapture =
{
    fr :
    {
        camera     : 'Caméra' ,
        cameraName : 'Caméra {0}' ,
        cancel     : 'Annuler' ,
        count      : '{0} / {1}' ,
        done       : 'Terminer' ,
        errors     :
        {
            busy     : 'Une autre application se sert de la caméra. Fermez-la, puis réessayez.' ,
            denied   : 'La caméra est bloquée. Autorisez-la dans les réglages du navigateur ou de l’ordinateur, puis réessayez.' ,
            error    : 'La caméra n’a pas pu démarrer.' ,
            insecure : 'La caméra demande une adresse sécurisée (HTTPS).' ,
            noDevice : 'Aucune caméra n’a été trouvée.' ,
        } ,
        failed     : 'La photo n’a pas pu être prise. Réessayez.' ,
        file       : 'Choisir un fichier' ,
        keep       : 'Garder' ,
        photo      : 'La photo prise' ,
        region     : 'Prendre une photo' ,
        retake     : 'Reprendre' ,
        retry      : 'Réessayer' ,
        starting   : 'Ouverture de la caméra…' ,
        stop       : 'Arrêter le compte à rebours' ,
        take       : 'Prendre la photo' ,
        taken      : 'La photo est prise.' ,
        title      : 'Prendre une photo' ,
    } ,
    en :
    {
        camera     : 'Camera' ,
        cameraName : 'Camera {0}' ,
        cancel     : 'Cancel' ,
        count      : '{0} / {1}' ,
        done       : 'Done' ,
        errors     :
        {
            busy     : 'Another application is using the camera. Close it, then try again.' ,
            denied   : 'The camera is blocked. Allow it in the settings of the browser or of the computer, then try again.' ,
            error    : 'The camera could not start.' ,
            insecure : 'The camera needs a secure address (HTTPS).' ,
            noDevice : 'No camera was found.' ,
        } ,
        failed     : 'The photo could not be taken. Try again.' ,
        file       : 'Choose a file' ,
        keep       : 'Keep' ,
        photo      : 'The photo taken' ,
        region     : 'Take a photo' ,
        retake     : 'Take it again' ,
        retry      : 'Try again' ,
        starting   : 'Opening the camera…' ,
        stop       : 'Stop the countdown' ,
        take       : 'Take the photo' ,
        taken      : 'The photo is taken.' ,
        title      : 'Take a photo' ,
    } ,
} ;

export default cameraCapture ;
