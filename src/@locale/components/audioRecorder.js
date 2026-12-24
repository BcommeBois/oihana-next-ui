/**
 * Default copy of `AudioRecorder`. `errors` are the states of `useAudioRecorder`,
 * `notices` why a recording ended without being asked to.
 */
const audioRecorder =
{
    fr :
    {
        again     : 'Refaire' ,
        cancel    : 'Annuler' ,
        close     : 'Fermer' ,
        errors    :
        {
            busy        : 'Une autre application se sert du micro. Fermez-la, puis réessayez.' ,
            denied      : 'Le micro est bloqué. Autorisez-le dans les réglages du navigateur ou de l’ordinateur, puis réessayez.' ,
            error       : 'L’enregistrement n’a pas pu démarrer.' ,
            insecure    : 'Le micro demande une adresse sécurisée (HTTPS).' ,
            noDevice    : 'Aucun micro n’a été trouvé.' ,
            unsupported : 'Ce navigateur ne sait pas enregistrer un son.' ,
        } ,
        note      : 'La note' ,
        notices   :
        {
            cut   : 'Le micro s’est coupé. Ce qui a été dit avant est gardé.' ,
            limit : 'La durée maximale est atteinte. La note est gardée.' ,
        } ,
        pause     : 'Pause' ,
        paused    : 'En pause' ,
        record    : 'Enregistrer' ,
        recorded  : 'La note est enregistrée.' ,
        recording : 'Enregistrement en cours' ,
        region    : 'Note vocale' ,
        remove    : 'Supprimer' ,
        resume    : 'Reprendre' ,
        retry     : 'Réessayer' ,
        silent    : 'On ne vous entend pas. Vérifiez le micro.' ,
        starting  : 'Ouverture du micro…' ,
        stop      : 'Terminer' ,
        trim      : 'Couper' ,
        trimFailed : 'La fenêtre de découpe n’a pas pu s’ouvrir. Réessayez.' ,
    } ,
    en :
    {
        again     : 'Do it again' ,
        cancel    : 'Cancel' ,
        close     : 'Close' ,
        errors    :
        {
            busy        : 'Another application is using the microphone. Close it, then try again.' ,
            denied      : 'The microphone is blocked. Allow it in the settings of the browser or of the computer, then try again.' ,
            error       : 'The recording could not start.' ,
            insecure    : 'The microphone needs a secure address (HTTPS).' ,
            noDevice    : 'No microphone was found.' ,
            unsupported : 'This browser cannot record a sound.' ,
        } ,
        note      : 'The note' ,
        notices   :
        {
            cut   : 'The microphone was cut. What was said before is kept.' ,
            limit : 'The longest length is reached. The note is kept.' ,
        } ,
        pause     : 'Pause' ,
        paused    : 'Paused' ,
        record    : 'Record' ,
        recorded  : 'The note is recorded.' ,
        recording : 'Recording' ,
        region    : 'Voice note' ,
        remove    : 'Remove' ,
        resume    : 'Resume' ,
        retry     : 'Try again' ,
        silent    : 'You cannot be heard. Check the microphone.' ,
        starting  : 'Opening the microphone…' ,
        stop      : 'Finish' ,
        trim      : 'Cut' ,
        trimFailed : 'The window that cuts could not open. Try again.' ,
    } ,
} ;

export default audioRecorder ;
